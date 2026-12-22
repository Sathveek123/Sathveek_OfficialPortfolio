"use client";

import { motion, useScroll } from "framer-motion";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="read-bar" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}
