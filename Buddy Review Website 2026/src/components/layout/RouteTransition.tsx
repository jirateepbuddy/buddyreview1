"use client";

import { usePathname } from "next/navigation";
import { LayoutReveal } from "@/components/motion/LayoutReveal";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return <LayoutReveal key={pathname}>{children}</LayoutReveal>;
}
