import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function AnimatedGradientText({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "animate-gradient-text bg-[linear-gradient(90deg,var(--primary),var(--accent),var(--secondary),var(--primary))] bg-[length:200%_auto] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(34,211,238,0.25)]",
        className,
      )}
    >
      {children}
    </span>
  )
}
