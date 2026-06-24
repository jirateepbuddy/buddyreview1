"use client";

import { useMotionValue, motion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";

export function HeroCursorLayer() {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const springX = useSpring(x, { stiffness: 90, damping: 22 });
  const springY = useSpring(y, { stiffness: 90, damping: 22 });
  const left = useTransform(springX, (value) => `${value}%`);
  const top = useTransform(springY, (value) => `${value}%`);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 100);
    y.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-ambient-orb bg-brand-violet/25 absolute top-[-12rem] right-[-8rem] size-[34rem] rounded-full blur-3xl" />
      <motion.div
        className="bg-brand-pink/25 absolute size-72 rounded-full blur-3xl"
        style={{
          left,
          top,
          translateX: "-50%",
          translateY: "-50%"
        }}
      />
      <div className="hero-grid-drift absolute inset-[-4rem] bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
    </div>
  );
}
