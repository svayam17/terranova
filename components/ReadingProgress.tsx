"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/* Thin bronze line under the header that fills as the article is read. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-bronze"
      style={{ scaleX }}
    />
  );
}
