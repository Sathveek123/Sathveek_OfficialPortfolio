"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { buildFormation, rng, type Formation, type Palette, type Rgb } from "./formations";

const COUNT = 3800;
const MORPH_SECONDS = 1.7;
export const MOTION_KEY = "motion-paused";
export const MOTION_EVENT = "motion-toggle";

const hex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Rgb;
const PALETTES: Record<"dark" | "light", Palette> = {
  dark: { steel: hex("#6f93a3"), pale: hex("#dfeaee"), deep: hex("#35525f"), crimson: hex("#f0264f"), marigold: hex("#ffc224") },
  light: { steel: hex("#6b8c9b"), pale: hex("#f7fafb"), deep: hex("#2c4753"), crimson: hex("#d81440"), marigold: hex("#f5b000") },
};

const vertex = /* glsl */ `
  attribute vec3 aFrom, aTo, aFromS, aToS, aFromC, aToC;
  attribute float aSeed;
  uniform float uT, uTime, uBurst, uWaveA, uWaveB, uPush;
  uniform vec2 uPointer;
  varying vec3 vColor;
  varying vec3 vNormal2;
  varying float vDepth;

  mat3 axisAngle(vec3 a, float r) {
    float s = sin(r), c = cos(r), o = 1.0 - c;
    return mat3(o*a.x*a.x+c, o*a.x*a.y-a.z*s, o*a.z*a.x+a.y*s,
                o*a.x*a.y+a.z*s, o*a.y*a.y+c, o*a.y*a.z-a.x*s,
                o*a.z*a.x-a.y*s, o*a.y*a.z+a.x*s, o*a.z*a.z+c);
  }

  void main() {
    float t = clamp(uT * 1.7 - aSeed * 0.7, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float air = sin(t * 3.14159);
    vec3 dir = normalize(vec3(sin(aSeed * 91.7), cos(aSeed * 47.3), sin(aSeed * 23.1 + 1.0)) + 0.001);
    vec3 centre = mix(aFrom, aTo, t) + dir * air * (0.8 + aSeed * 1.6);
    centre += (normalize(centre + 0.001) * 0.9 + dir) * uBurst * (0.6 + aSeed * 1.8);
    centre.y += sin(centre.x * 1.3 + centre.z * 0.9 + uTime * 1.4) * mix(uWaveA, uWaveB, t);

    float near = 1.0 - smoothstep(0.0, 1.5, distance(centre.xy, uPointer));
    near *= uPush;
    centre.z += near * 0.9;
    centre.xy += normalize(centre.xy - uPointer + 0.001) * near * 0.22;

    mat3 spin = axisAngle(dir, (air + uBurst * 0.8) * 3.0 + near * 0.35);
    vec3 pos = centre + spin * (position * mix(aFromS, aToS, t));
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vNormal2 = normalize(mat3(modelMatrix) * (spin * normal));
    vColor = mix(aFromC, aToC, t);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform float uAmbient;
  varying vec3 vColor;
  varying vec3 vNormal2;
  varying float vDepth;
  void main() {
    vec3 n = normalize(vNormal2);
    float key = max(dot(n, normalize(vec3(-0.35, 0.65, 0.75))), 0.0);
    float fill = max(dot(n, normalize(vec3(0.9, 0.1, 0.3))), 0.0);
    float shade = uAmbient + key * 0.6 + fill * 0.14;
    shade *= 1.0 - smoothstep(17.0, 27.0, vDepth) * 0.45;
    gl_FragColor = vec4(vColor * shade, 1.0);
  }
`;

const ease = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/**
 * One fixed canvas for the whole site. Any element with `data-form` is a window
 * onto it: the most visible one decides which shape the blocks build.
 */
export function BlockField() {
  const host = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<"dark" | "light">("dark");
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    themeRef.current = resolvedTheme === "light" ? "light" : "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed || !host.current) return;
      const el = host.current;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        document.documentElement.classList.add("no-gl");
        return;
      }
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
      camera.position.z = 17;
      const group = new THREE.Group();
      scene.add(group);

      const box = new THREE.BoxGeometry(1, 1, 1);
      const geo = new THREE.InstancedBufferGeometry();
      geo.index = box.index;
      geo.setAttribute("position", box.getAttribute("position"));
      geo.setAttribute("normal", box.getAttribute("normal"));
      geo.instanceCount = COUNT;
      const attr = (size: number) => {
        const a = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * size), size);
        a.setUsage(THREE.DynamicDrawUsage);
        return a;
      };
      const A = { aFrom: attr(3), aTo: attr(3), aFromS: attr(3), aToS: attr(3), aFromC: attr(3), aToC: attr(3), aSeed: attr(1) };
      for (const [k, v] of Object.entries(A)) geo.setAttribute(k, v);

      const rand = rng(77);
      const seeds = A.aSeed.array as Float32Array;
      for (let i = 0; i < COUNT; i++) {
        seeds[i] = rand();
        for (let k = 0; k < 3; k++) (A.aTo.array as Float32Array)[i * 3 + k] = (rand() - 0.5) * 22;
      }

      const uniforms = {
        uT: { value: 1 }, uTime: { value: 0 }, uBurst: { value: 0 }, uWaveA: { value: 0 }, uWaveB: { value: 0 },
        uPush: { value: 0 }, uPointer: { value: new THREE.Vector2(99, 99) }, uAmbient: { value: 0.42 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      group.add(mesh);

      // The portrait stays a real photograph, standing between the blocks behind and in front of it.
      const photo = new THREE.TextureLoader().load("/images/portrait-cutout.webp", () => {
        photoReady = true;
        dirty = true;
      });
      photo.colorSpace = THREE.SRGBColorSpace;
      photo.generateMipmaps = false;
      photo.minFilter = THREE.LinearFilter;
      photo.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const photoGeo = new THREE.PlaneGeometry(8.4, 8.4);
      const photoMat = new THREE.MeshBasicMaterial({ map: photo, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
      const figure = new THREE.Mesh(photoGeo, photoMat);
      figure.visible = false;
      scene.add(figure);

      const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let paused = localStorage.getItem(MOTION_KEY) === "1";
      const still = () => paused || reduceQuery.matches;

      let photoReady = false;
      let current = "";
      let request = 0;
      let form: Formation | null = null;
      let burstUntil = 0;
      let dirty = true;

      const retarget = async (key: string, name: string, theme: "dark" | "light") => {
        const id = ++request;
        const next = await buildFormation(name, PALETTES[theme]).catch(() => buildFormation("wave", PALETTES[theme]));
        if (disposed || id !== request) return;

        // Freeze the blocks exactly where they are, mid-flight or not.
        const T = uniforms.uT.value;
        const pairs = [[A.aFrom, A.aTo], [A.aFromS, A.aToS], [A.aFromC, A.aToC]] as const;
        for (let i = 0; i < COUNT; i++) {
          const s = seeds[i];
          const t = ease(T * 1.7 - s * 0.7);
          for (const [f, to] of pairs) {
            const fa = f.array as Float32Array;
            const ta = to.array as Float32Array;
            for (let k = 0; k < 3; k++) fa[i * 3 + k] += (ta[i * 3 + k] - fa[i * 3 + k]) * t;
          }
          const air = Math.sin(t * Math.PI) * (0.8 + s * 1.6);
          if (air > 0.001) {
            const d = [Math.sin(s * 91.7), Math.cos(s * 47.3), Math.sin(s * 23.1 + 1)];
            const l = Math.hypot(d[0], d[1], d[2]) || 1;
            for (let k = 0; k < 3; k++) (A.aFrom.array as Float32Array)[i * 3 + k] += (d[k] / l) * air;
          }
        }

        const r = rng(name.length * 13 + 5);
        const order = Array.from({ length: COUNT }, (_, i) => i);
        for (let i = COUNT - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        const to = A.aTo.array as Float32Array;
        const ts = A.aToS.array as Float32Array;
        const tc = A.aToC.array as Float32Array;
        for (let i = 0; i < COUNT; i++) {
          const o = order[i] * 3;
          const b = next.blocks[i];
          if (b) {
            to.set(b.p, o);
            ts.set(b.s, o);
            tc.set(b.c, o);
          } else {
            // Spare blocks wait as fine dust around the shape.
            const a = r() * Math.PI * 2;
            const rad = 4.6 + r() * 3.4;
            // Behind the photograph, never across the face.
            const z = Math.sin(a) * rad;
            to.set([Math.cos(a) * rad, (r() - 0.5) * 9, next.photo ? -2.4 - Math.abs(z) : z], o);
            const s = i % 34 === 0 ? 0.05 : 0;
            ts.set([s, s, s], o);
            tc.set(PALETTES[theme].steel, o);
          }
        }
        for (const v of Object.values(A)) v.needsUpdate = true;
        uniforms.uWaveA.value = uniforms.uWaveB.value;
        uniforms.uWaveB.value = next.wave ?? 0;
        uniforms.uT.value = still() ? 1 : 0;
        form = next;
        current = key;
        burstUntil = 0;
        dirty = true;
      };

      let w = 0;
      let h = 0;
      const resize = () => {
        w = window.innerWidth;
        // Largest viewport height, so mobile URL bars don't rescale the scene.
        h = el.clientHeight;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        dirty = true;
      };
      resize();

      const pointer = { x: 0, y: 0, active: false };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        pointer.x = (e.clientX / w) * 2 - 1;
        pointer.y = -((e.clientY / h) * 2 - 1);
        pointer.active = true;
      };
      // Following an internal link shakes the blocks loose before the next page rebuilds them.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as Element | null)?.closest?.("a");
        if (!a || a.target || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (a.origin !== location.origin || a.pathname === location.pathname) return;
        burstUntil = performance.now() + 900;
      };
      const onToggle = () => {
        paused = localStorage.getItem(MOTION_KEY) === "1";
        dirty = true;
      };
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("click", onClick, true);
      window.addEventListener(MOTION_EVENT, onToggle);

      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      const ndc = new THREE.Vector2();
      let raf = 0;
      let frame = 0;
      let last = performance.now();
      let spin = 0;
      let visible = false;
      let pending = "";
      let side = "right";

      const pickStage = () => {
        let best: HTMLElement | null = null;
        let area = 0;
        document.querySelectorAll<HTMLElement>("[data-form]").forEach((n) => {
          const r = n.getBoundingClientRect();
          const seen = Math.min(r.bottom, h) - Math.max(r.top, 0);
          if (seen > area) {
            area = seen;
            best = n;
          }
        });
        visible = area > 4;
        const stage = best as HTMLElement | null;
        if (!stage) return;
        const key = `${stage.dataset.form}|${themeRef.current}`;
        const nextSide = stage.dataset.side ?? "right";
        if (nextSide !== side) dirty = true;
        side = nextSide;
        if (key !== pending) {
          pending = key;
          spin = Math.atan2(Math.sin(spin), Math.cos(spin));
          void retarget(key, stage.dataset.form ?? "wave", themeRef.current);
        }
      };

      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (frame++ % 6 === 0) pickStage();
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible || !form || !current) return;

        const calm = still();
        if (calm && !dirty) return;
        const k = calm ? 1 : 1 - Math.exp(-dt * 3.2);

        const wide = w / h > 0.95;
        const halfW = Math.tan((35 * Math.PI) / 360) * 17 * (w / h);
        const mid = side === "hero";
        const squat = w < 620 && (w / h > 0.49 || w < 350); // short phones: leave room for the copy
        const low = side === "low-left";
        const scale = wide ? (low ? 0.62 : 1) * Math.min(1, halfW / (mid ? 8.6 : 9.4)) : mid ? Math.min(squat ? 0.4 : 0.54, halfW / 4.3) : Math.min(0.66, halfW / 4.7);
        const tx = wide ? (side === "center" ? 0 : (side === "left" || low ? -1 : 1) * halfW * (mid ? 0.55 : 0.48)) : 0;
        const ty = wide ? (low ? -2.5 : -0.35) : mid ? (squat ? 0.95 : 0.68) : -2.55;
        group.position.x += (tx - group.position.x) * k;
        group.position.y += (ty - group.position.y) * k;
        group.scale.setScalar(group.scale.x + (scale - group.scale.x) * k);

        if (!calm) {
          uniforms.uTime.value += dt;
          uniforms.uT.value = Math.min(1, uniforms.uT.value + dt / MORPH_SECONDS);
          spin = form.spin ? spin + dt * form.spin : spin * (1 - k);
        } else {
          uniforms.uT.value = 1;
          spin = 0;
        }
        const flip = side === "left" || low ? -1 : 1;
        const sway = calm || form.spin ? 0 : Math.sin(now / 2600) * (form.sway ?? 0.09);
        const px = calm || !pointer.active ? 0 : pointer.x;
        const py = calm || !pointer.active ? 0 : pointer.y;
        group.rotation.x += (form.tilt[0] - py * 0.16 - group.rotation.x) * k;
        group.rotation.y += (form.tilt[1] * flip + spin + sway + px * 0.32 - group.rotation.y) * k;

        const burst = now < burstUntil && !calm ? 1 : 0;
        uniforms.uBurst.value += (burst - uniforms.uBurst.value) * (1 - Math.exp(-dt * 7));

        const push = pointer.active && !calm && wide ? 1 : 0;
        uniforms.uPush.value += (push - uniforms.uPush.value) * k;
        if (push) {
          group.updateMatrixWorld();
          ray.setFromCamera(ndc.set(pointer.x, pointer.y), camera);
          if (ray.ray.intersectPlane(plane, hit)) {
            group.worldToLocal(hit);
            const p = uniforms.uPointer.value;
            if (p.x > 50) p.set(hit.x, hit.y);
            p.x += (hit.x - p.x) * (1 - Math.exp(-dt * 9));
            p.y += (hit.y - p.y) * (1 - Math.exp(-dt * 9));
          }
        }
        const show = form.photo && photoReady && !burst && (calm || uniforms.uT.value > 0.4) ? 1 : 0;
        photoMat.opacity += (show - photoMat.opacity) * (calm ? 1 : 1 - Math.exp(-dt * (show ? 4 : 9)));
        figure.visible = photoMat.opacity > 0.01;
        figure.position.copy(group.position);
        figure.scale.copy(group.scale);
        figure.rotation.set(group.rotation.x * 0.5, (group.rotation.y - form.tilt[1] * flip) * 0.6, 0);

        uniforms.uAmbient.value = themeRef.current === "light" ? 0.56 : 0.5;
        renderer.render(scene, camera);
        if (el.dataset.ready !== "1") el.dataset.ready = "1";
        dirty = false;
      };
      raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("click", onClick, true);
        window.removeEventListener(MOTION_EVENT, onToggle);
        photo.dispose();
        photoGeo.dispose();
        photoMat.dispose();
        geo.dispose();
        box.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={host} className="block-field" aria-hidden="true" />;
}
