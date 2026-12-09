import type { PointerEvent as ReactPointerEvent, ReactNode } from "react"
import { useRef } from "react"

import { cn } from "@/lib/utils"

export function SpotlightCard({
  children,
  className,
  color = "rgba(14, 165, 233, 0.18)",
}: {
  children: ReactNode
  className?: string
  color?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    element.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`)
    element.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={cn("group relative overflow-hidden rounded-lg", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${color}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
