import type * as React from "react";
import { cn } from "@/lib/utils";

type PageWrapperProps = React.HTMLAttributes<HTMLDivElement>;

export function PageWrapper({ className, ...props }: PageWrapperProps) {
  return <div className={cn("relative min-h-screen overflow-x-clip", className)} {...props} />;
}
