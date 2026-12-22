"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Actions } from "@/components/kit";

const faces = [
  {
    src: "/images/about.jpeg",
    alt: "Sathveek smiling in a red hoodie, leaning on a railing",
    pos: "50% 30%",
    title: "It started with curiosity.",
    body: "How websites worked, how games were built, and why some systems scaled while others broke. I learned by building, not by following a roadmap.",
  },
  {
    src: "/images/stats.jpeg",
    alt: "Sathveek in a black shirt against a steel shutter",
    pos: "55% 30%",
    title: "Then the work got real.",
    body: "Freelance clients brought deadlines and consequences. A trading bot built for one of them became Signal Glow.",
  },
  {
    src: "/images/contact.jpeg",
    alt: "Sathveek laughing on a forest road covered in yellow flowers",
    pos: "45% 75%",
    title: "Now I design whole systems.",
    body: "I work across AI, automation, web and games while finishing a B.Tech in AI and machine learning at GMRIT, class of 2027.",
  },
];

/** Three photographs on a triangular prism that turns as you scroll. */
export function Prism() {
  const track = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const [face, setFace] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // Hold on each face, turn quickly between them.
  const angle = useTransform(scrollYProgress, [0, 0.22, 0.42, 0.58, 0.78, 1], [0, 0, -120, -120, -240, -240]);
  const smooth = useSpring(angle, { stiffness: 140, damping: 26 });
  useMotionValueEvent(angle, "change", (v) => setFace(Math.min(2, Math.round(-v / 120))));

  return (
    <section ref={track} className="solid alt prism-track" aria-label="About Sathveek">
      <div className="prism-stage">
        <div className="wrap">
          <div className="prism-copy">
            {faces.map((f, i) => (
              <div key={f.src} data-on={face === i}>
                <h2 className="d2">{f.title}</h2>
                <p className="lead">{f.body}</p>
                {i === 2 ? (
                  <div style={{ marginTop: 28 }}>
                    <Actions items={[{ label: "Read the journey", href: "/journey" }, { label: "About me", href: "/about" }]} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="prism-view">
            <motion.div className="prism" style={{ rotateY: reduce ? face * -120 : smooth, z: "calc(var(--face) * -0.2887)" }}>
              {faces.map((f, i) => (
                <figure key={f.src} style={{ "--n": i } as React.CSSProperties}>
                  <Image src={f.src} alt={f.alt} width={900} height={1008} sizes="(max-width: 900px) 62vw, 540px" style={{ objectPosition: f.pos }} />
                </figure>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
