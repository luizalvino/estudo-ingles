import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function ShineBorder({
  children,
  className,
  color = "var(--primary)",
  duration = 6,
}: {
  children: ReactNode
  className?: string
  color?: string
  duration?: number
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl p-px", className)}>
      <div
        aria-hidden
        className="animate-shine-border pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          backgroundImage: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          backgroundSize: "200% 100%",
          animationDuration: `${duration}s`,
        }}
      />
      <div className="relative h-full rounded-[inherit] bg-card">{children}</div>
    </div>
  )
}
