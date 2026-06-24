import type * as React from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div";
};

export function SectionShell({ as: Comp = "section", className, ...props }: SectionShellProps) {
  return <Comp className={cn("section-shell py-20 md:py-28", className)} {...props} />;
}
