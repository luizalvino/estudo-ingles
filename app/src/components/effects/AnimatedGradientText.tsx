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
        "bg-[linear-gradient(90deg,var(--primary),var(--secondary))] bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </span>
  )
}
