"use client";

import { useEffect, useRef } from "react";

export function GlobalInteractionLayer() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: -120, y: -120 });
  const currentRef = useRef({ x: -120, y: -120 });

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const update = () => {
      const current = currentRef.current;
      const target = targetRef.current;

      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      rafRef.current = requestAnimationFrame(update);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetRef.current = {
        x: event.clientX - 12,
        y: event.clientY - 12
      };
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true
    });
    rafRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden
      className="global-cursor border-brand-pink/60 pointer-events-none fixed top-0 left-0 z-[70] hidden size-6 rounded-full border mix-blend-screen md:block"
    />
  );
}
