import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/compartilhado/utilitarios"

export function BarraProgresso({
  value,
  max,
  label,
  className,
  barClassName,
}: {
  value: number
  max: number
  label: string
  className?: string
  barClassName?: string
}) {
  const reduce = useReducedMotion()
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("h-2 overflow-hidden rounded-full bg-muted", className)}
    >
      <motion.div
        initial={reduce ? false : { width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
        className={cn("h-full rounded-full bg-primary", barClassName)}
      />
    </div>
  )
}
