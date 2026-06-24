import type * as React from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("bento-grid", className)} {...props} />;
}

export function BentoItem({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("blur-gradient-surface rounded-lg p-6", className)} {...props} />;
}
