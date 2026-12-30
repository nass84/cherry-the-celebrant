import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * A box that looks like torn paper. White by default; pass
 * `[--paper:#f5f1e8]` for the cream paper used on red sections.
 */
export function TornPaper({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("torn-paper", className)} {...props} />;
}
