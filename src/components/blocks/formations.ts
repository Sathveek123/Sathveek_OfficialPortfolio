/**
 * Every shape the block field can take. Each builder returns plain blocks
 * (position, size, colour); the renderer flies the same blocks between them.
 * Shapes are centred on the origin and fit roughly inside a 8 x 8 x 8 space.
 */
export type Rgb = [number, number, number];
export type Block = { p: Rgb; s: Rgb; c: Rgb };
export type Palette = { steel: Rgb; pale: Rgb; deep: Rgb; crimson: Rgb; marigold: Rgb };
export type Formation = { blocks: Block[]; tilt: [number, number]; spin: number; sway?: number; wave?: number };

export const FORM_NAMES = [
  "portrait", "candles", "campus", "drone", "ship", "graph", "stack", "stairs", "wave", "bars",
] as const;
export type FormName = (typeof FORM_NAMES)[number] | `text:${string}`;

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const cube = (p: Rgb, s: number, c: Rgb): Block => ({ p, s: [s, s, s], c });

let portraitPixels: Promise<ImageData> | null = null;
function loadPortrait() {
  portraitPixels ??= new Promise<ImageData>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = img.width;
      cv.height = img.height;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      if (!ctx) return reject(new Error("2d context unavailable"));
      ctx.drawImage(img, 0, 0);
      resolve(ctx.getImageData(0, 0, img.width, img.height));
    };
    img.onerror = () => reject(new Error("portrait map failed to load"));
    img.src = "/images/portrait-blocks.png";
  });
  return portraitPixels;
}

async function portrait(pal: Palette): Promise<Formation> {
  const { data, width: n } = await loadPortrait();
  const u = 8.6 / n;
  const blocks: Block[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      if (data[i + 3] < 128) continue;
      let c: Rgb = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255];
      const l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
      if (c[2] > c[0] + 0.05 && l > 0.25) continue; // leftover studio backdrop
      if (l < 0.3) c = mix(c, pal.deep, 0.55); // lift the suit off a dark page
      // Head is a rounded form, torso a shallower one; brightness adds relief.
      const hx = (x - n * 0.47) / (n * 0.19);
      const hy = (y - n * 0.26) / (n * 0.25);
      const head = Math.sqrt(Math.max(0, 1 - hx * hx - hy * hy));
      const tx = (x - n * 0.5) / (n * 0.52);
      const torso = y > n * 0.5 ? Math.sqrt(Math.max(0, 1 - tx * tx)) * 0.7 : 0;
      const z = Math.max(head * 1.5, torso) + l * 0.35;
      const d = u * 6;
      blocks.push({ p: [(x - n / 2) * u, (n / 2 - y) * u, z - 0.6], s: [u * 0.985, u * 0.985, d], c });
    }
  }
  return { blocks, tilt: [0.02, -0.22], spin: 0 };
}

function candles(pal: Palette): Formation {
  const r = rng(11);
  const b: Block[] = [];
  const u = 0.155;
  let price = -9;
  const closes: number[] = [];
  for (let i = 0; i < 24; i++) {
    const x = (i - 11.5) * 0.36;
    const move = Math.round((r() - 0.4 - price * 0.008) * 13) || 2;
    const open = price;
    price = Math.max(-15, Math.min(21, price + move));
    const lo = Math.min(open, price);
    const hi = Math.max(open, price) + 1;
    const c = move > 0 ? pal.pale : pal.crimson;
    for (let y = lo; y < hi; y++)
      for (const dx of [-0.5, 0.5])
        for (const dz of [-0.5, 0.5]) b.push(cube([x + dx * u, y * u, dz * u], u * 0.95, c));
    const up = 1 + Math.floor(r() * 5);
    const dn = 1 + Math.floor(r() * 5);
    for (let k = 0; k < up; k++) b.push(cube([x, (hi + k) * u, 0], u * 0.42, c));
    for (let k = 1; k <= dn; k++) b.push(cube([x, (lo - k) * u, 0], u * 0.42, c));
    const vol = 2 + Math.floor(r() * 7);
    for (let y = 0; y < vol; y++)
      for (const dx of [-0.5, 0.5]) b.push(cube([x + dx * u, -4 + y * u, 0.9], u * 0.9, pal.steel));
    closes.push(price);
  }
  // Moving average: the signal running through the noise.
  const avg = closes.map((_, i) => {
    const w = closes.slice(Math.max(0, i - 4), i + 1);
    return w.reduce((s, v) => s + v, 0) / w.length;
  });
  for (let i = 0; i < 23; i++)
    for (let k = 0; k < 7; k++) {
      const t = k / 7;
      b.push(cube([(i + t - 11.5) * 0.36, (avg[i] + (avg[i + 1] - avg[i]) * t + 4) * u, 0.62], 0.12, pal.marigold));
    }
  return { blocks: b, tilt: [0.12, -0.42], spin: 0, sway: 0.14 };
}

function campus(pal: Palette): Formation {
  const r = rng(5);
  const b: Block[] = [];
  const u = 0.29;
  const G = 27;
  for (let x = 0; x < G; x++)
    for (let z = 0; z < G; z++) {
      const path = x === 13 || z === 12 || x === 14;
      b.push({
        p: [(x - G / 2) * u, -2.2, (z - G / 2) * u],
        s: [u * 0.94, u * 0.4, u * 0.94],
        c: path ? pal.pale : pal.deep,
      });
    }
  const halls: Array<[number, number, number, number, number]> = [
    [2, 2, 9, 5, 9], [16, 2, 8, 7, 14], [2, 15, 7, 9, 6], [17, 15, 7, 6, 10], [2, 8, 4, 3, 4], [18, 22, 6, 4, 4],
  ];
  for (const [x0, z0, w, d, h] of halls)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        for (let z = 0; z < d; z++) {
          const wall = x === 0 || z === 0 || x === w - 1 || z === d - 1;
          if (!wall && y !== h - 1) continue;
          const win = wall && y % 2 === 1 && (x + z) % 2 === 1 && y !== h - 1;
          const c = win ? (r() > 0.45 ? pal.marigold : pal.deep) : y === h - 1 ? pal.pale : pal.steel;
          b.push(cube([(x0 + x - G / 2) * u, -2 + (y + 0.5) * u, (z0 + z - G / 2) * u], u * 0.95, c));
        }
  for (let y = 0; y < 13; y++) b.push(cube([0, -2 + y * u, 0], u * 0.8, y > 9 ? pal.crimson : pal.pale));
  return { blocks: b, tilt: [0.5, -0.7], spin: 0.12 };
}

function drone(pal: Palette): Formation {
  const b: Block[] = [];
  const u = 0.25;
  const R = 9;
  for (let x = -R; x <= R; x++)
    for (let y = -R; y <= R; y++)
      for (let z = -R; z <= R; z++) {
        const d = Math.hypot(x, y, z);
        if (d > R || d < R - 1.05) continue;
        const eye = z > 0 ? Math.hypot(x, y) : 99;
        if (Math.abs(y) < 0.5 && eye > 5.5) continue; // equator seam
        let c = pal.steel;
        if (eye < 1.8) c = pal.marigold;
        else if (eye < 3.6) c = pal.crimson;
        else if (eye < 5.2) c = pal.deep;
        else if (y > 5 || (y < -5 && (x + z) % 3 === 0)) c = pal.pale;
        b.push(cube([x * u, y * u, z * u], u * 0.95, c));
      }
  for (const s of [-1, 1])
    for (let k = 0; k < 9; k++)
      for (let y = -4 + Math.floor(k / 2); y <= 4 - Math.floor(k / 2); y++)
        for (const z of [-1, 0]) b.push(cube([s * (10.5 + k * 0.9) * u, y * u, z * u], u * 0.88, k > 6 ? pal.crimson : pal.pale));
  for (let k = 0; k < 46; k++)
    for (const [ox, oy] of [[0, 0], [0.6, 0], [0, 0.6]] as const)
      b.push(cube([ox * u, oy * u, (10 + k * 0.8) * u], u * 0.5, k % 5 === 0 ? pal.marigold : pal.crimson));
  return { blocks: b, tilt: [0.12, -0.7], spin: 0, sway: 0.32 };
}

function ship(pal: Palette): Formation {
  // Left half of an original top-down fighter; mirrored on the centre line.
  const rows = [
    "........w", "........w", ".......ww", ".......wm", "......wwm", "......wsm", "c.....wsm", "c....wwss",
    "w....wsss", "w...wwsds", "w..wwssds", "wswwsssds", "wssssssds", "wsddsssss", "wsd.dssss", "ws...dssd",
    "w.....ddd", "......c.c", "......m.m", "........m",
  ];
  const pick: Record<string, Rgb> = { w: pal.pale, s: pal.steel, d: pal.deep, c: pal.crimson, m: pal.marigold };
  const b: Block[] = [];
  const u = 0.37;
  rows.forEach((row, y) => {
    for (let x = 0; x < 9; x++) {
      const c = pick[row[x]];
      if (!c) continue;
      const deep = x < 5 ? 0 : x < 7 ? 1 : 2;
      for (const s of x === 8 ? [0] : [-1, 1])
        for (let z = -deep; z <= deep; z++)
          b.push(cube([s * (8 - x) * u, (9.5 - y) * u, z * u * 0.8], u * 0.94, z === deep ? c : mix(c, pal.deep, 0.6)));
    }
  });
  const r = rng(8);
  for (let i = 0; i < 60; i++)
    b.push({ p: [(r() - 0.5) * 7.5, (r() - 0.5) * 9, -1.5 - r() * 2.5], s: [0.05, 0.2 + r() * 0.9, 0.05], c: pal.pale });
  return { blocks: b, tilt: [-0.42, -0.4], spin: 0, sway: 0.22 };
}

function graph(pal: Palette): Formation {
  const b: Block[] = [];
  const r = rng(21);
  const layers = [4, 6, 7, 5, 2];
  const nodes: Rgb[][] = layers.map((n, l) =>
    Array.from({ length: n }, (_, i): Rgb => [
      (l - 2) * 1.85,
      (i - (n - 1) / 2) * (6.6 / Math.max(n, 4)),
      (r() - 0.5) * 2.6,
    ]),
  );
  const route = [1, 3, 4, 2, 1];
  nodes.forEach((layer, l) =>
    layer.forEach((p, i) => {
      const live = route[l] === i;
      const u = live ? 0.19 : 0.145;
      for (let x = -1; x <= 1; x++)
        for (let y = -1; y <= 1; y++)
          for (let z = -1; z <= 1; z++)
            b.push(cube([p[0] + x * u, p[1] + y * u, p[2] + z * u], u * 0.94, live ? pal.marigold : (x + y + z) % 2 ? pal.pale : pal.steel));
      const next = nodes[l + 1];
      next?.forEach((q, j) => {
        const hot = live && route[l + 1] === j;
        if (!hot && r() > 0.62) return;
        const steps = hot ? 26 : 13;
        for (let k = 1; k < steps; k++) b.push(cube(mix(p, q, k / steps), hot ? 0.12 : 0.05, hot ? pal.crimson : pal.steel));
      });
    }),
  );
  return { blocks: b, tilt: [0.1, -0.45], spin: 0.25 };
}

function stack(pal: Palette): Formation {
  // The five layers he designs in: interface, logic, data, automation, monitoring.
  const b: Block[] = [];
  const u = 0.33;
  const n = 15;
  const tones = [pal.steel, pal.pale, pal.steel, pal.crimson, pal.marigold];
  tones.forEach((tone, l) => {
    const y = (l - 2) * 1.45;
    for (let x = 0; x < n; x++)
      for (let z = 0; z < n; z++) {
        const edge = x === 0 || z === 0 || x === n - 1 || z === n - 1;
        const raised = !edge && ((x * 3 + z * 5 + l * 7) % 11 === 0 || (x === z && l % 2 === 0));
        b.push({
          p: [(x - 7) * u, y + (raised ? 0.12 : 0), (z - 7) * u],
          s: [u * 0.95, raised ? u * 1.4 : u * 0.6, u * 0.95],
          c: raised ? pal.deep : tone,
        });
      }
    if (l < 4)
      for (const [cx, cz] of [[-6, -6], [6, -6], [-6, 6], [6, 6]] as const)
        for (let k = 1; k < 7; k++) b.push(cube([cx * u, y + k * 0.21, cz * u], 0.1, pal.pale));
  });
  return { blocks: b, tilt: [0.42, -0.72], spin: 0.14 };
}

function stairs(pal: Palette): Formation {
  const b: Block[] = [];
  const steps = 58;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const a = t * Math.PI * 3.6;
    const y = -3.9 + t * 7.6;
    const c = t > 0.9 ? pal.marigold : i % 14 === 13 ? pal.crimson : mix(pal.steel, pal.pale, t);
    for (let k = 0; k < 9; k++) {
      const rad = 0.75 + k * 0.29;
      for (const da of [-0.045, 0.045]) b.push(cube([Math.cos(a + da) * rad, y, Math.sin(a + da) * rad], 0.24, c));
    }
    for (let k = 0; k < 4; k++) b.push(cube([Math.cos(a) * 3.35, y + 0.24 + k * 0.17, Math.sin(a) * 3.35], 0.09, pal.pale));
  }
  for (let y = 0; y < 38; y++) b.push(cube([0, -3.9 + y * 0.21, 0], 0.3, pal.deep));
  return { blocks: b, tilt: [0.3, 0], spin: 0.3 };
}

function wave(pal: Palette): Formation {
  const b: Block[] = [];
  const u = 0.2;
  for (let x = 0; x < 58; x++)
    for (let z = 0; z < 46; z++) {
      const px = (x - 28.5) * u;
      const pz = (z - 22.5) * u;
      const h = Math.sin(px * 0.9) * 0.5 + Math.cos(pz * 1.1 + px * 0.5) * 0.55;
      const t = (h + 1.05) / 2.1;
      const c = t > 0.9 ? pal.marigold : t > 0.8 ? pal.crimson : mix(pal.deep, pal.pale, t);
      b.push({ p: [px, h, pz], s: [u * 0.9, u * (1 + t * 3.4), u * 0.9], c });
    }
  return { blocks: b, tilt: [0.55, -0.5], spin: 0.06, wave: 0.28 };
}

function bars(pal: Palette): Formation {
  const b: Block[] = [];
  const r = rng(3);
  const n = 52;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const h = 5 + Math.round(8 + Math.sin(a * 3) * 5 + Math.sin(a * 7) * 4 + r() * 4);
    for (let y = 0; y < h; y++)
      for (const rad of [3.1, 3.38])
        b.push(cube([Math.cos(a) * rad, -2.4 + y * 0.25, Math.sin(a) * rad], 0.23, y > 17 ? pal.marigold : y > 13 ? pal.crimson : mix(pal.steel, pal.pale, y / 13)));
  }
  return { blocks: b, tilt: [0.5, 0], spin: 0.22, wave: 0.12 };
}

function text(word: string, pal: Palette): Formation {
  const cv = document.createElement("canvas");
  const H = 26;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const b: Block[] = [];
  if (!ctx) return { blocks: b, tilt: [0, 0], spin: 0 };
  const font = `900 ${H}px Arial, Helvetica, sans-serif`;
  ctx.font = font;
  const W = Math.ceil(ctx.measureText(word).width) + 2;
  cv.width = W;
  cv.height = H;
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.fillText(word, 1, H / 2 + 1);
  const px = ctx.getImageData(0, 0, W, H).data;
  const u = Math.min(8.4 / W, 0.25);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (px[(y * W + x) * 4 + 3] < 120) continue;
      for (let z = 0; z < 4; z++) {
        const c = z < 3 ? pal.crimson : mix(pal.marigold, pal.pale, y / H);
        b.push(cube([(x - W / 2) * u, (H / 2 - y) * u, (z - 1.5) * u * 1.3], u * 0.95, c));
      }
    }
  return { blocks: b, tilt: [0.1, -0.42], spin: 0.1 };
}

export async function buildFormation(name: string, pal: Palette): Promise<Formation> {
  if (name.startsWith("text:")) return text(name.slice(5), pal);
  switch (name) {
    case "portrait": return portrait(pal);
    case "candles": return candles(pal);
    case "campus": return campus(pal);
    case "drone": return drone(pal);
    case "ship": return ship(pal);
    case "graph": return graph(pal);
    case "stack": return stack(pal);
    case "stairs": return stairs(pal);
    case "bars": return bars(pal);
    default: return wave(pal);
  }
}
