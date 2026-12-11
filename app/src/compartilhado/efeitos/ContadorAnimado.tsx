import { useEffect } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"

export function ContadorAnimado({
  value,
  className,
}: {
  value: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const count = useMotionValue(reduce ? value : 0)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (reduce) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration: 0.8, ease: "easeOut" })
    return () => controls.stop()
  }, [count, reduce, value])

  return <motion.span className={className}>{rounded}</motion.span>
}
