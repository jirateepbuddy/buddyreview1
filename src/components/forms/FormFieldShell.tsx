import type * as React from "react";
import { cn } from "@/lib/utils";

export function FormFieldShell({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-2", className)} {...props} />;
}
