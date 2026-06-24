"use client";

import { useEffect, useRef, useState } from "react";

type CountUpNumberProps = {
  value: string;
};

export function CountUpNumber({ value }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const number = Number(value.replace(/[^0-9]/g, ""));
    const suffix = value.replace(/[0-9,]/g, "");

    if (!number || !ref.current) {
      setDisplayValue(value);
      return;
    }

    const element = ref.current;
    let frame = 0;
    let animationFrame = 0;
    const totalFrames = 72;

    const run = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      const current = Math.round(number * progress);

      setDisplayValue(`${current.toLocaleString()}${suffix}`);

      if (frame < totalFrames) {
        animationFrame = requestAnimationFrame(run);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        run();
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return <span ref={ref}>{displayValue}</span>;
}
