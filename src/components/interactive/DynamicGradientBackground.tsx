"use client";

import { motion } from "framer-motion";

export function DynamicGradientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0] }}
        className="absolute left-[-10rem] top-[-8rem] size-[32rem] rounded-full bg-brand-pink/20 blur-3xl"
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        animate={{ x: [0, -28, 22, 0], y: [0, 18, -22, 0] }}
        className="absolute right-[-12rem] top-24 size-[36rem] rounded-full bg-brand-violet/25 blur-3xl"
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  );
}
