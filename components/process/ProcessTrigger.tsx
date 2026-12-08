"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useProcessViewer } from "./ProcessViewerProvider";

/** Text link that opens the process viewer. */
export function ProcessLink({ className = "", children }: { className?: string; children: ReactNode }) {
  const { open } = useProcessViewer();
  return (
    <button type="button" onClick={() => open(0)} className={className}>
      {children}
    </button>
  );
}

/** Button that opens the process viewer. */
export function ProcessButton({
  variant = "secondary",
  className = "",
  scene = 0,
  children,
}: {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  scene?: number;
  children: ReactNode;
}) {
  const { open } = useProcessViewer();
  return (
    <Button type="button" variant={variant} className={className} onClick={() => open(scene)}>
      {children}
    </Button>
  );
}
