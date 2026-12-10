import {
  Briefcase,
  Coffee,
  Headphones,
  MessageCircle,
  Users,
  type LucideIcon,
} from "lucide-react"

export interface ScenarioVisual {
  icon: LucideIcon
  iconBox: string
  text: string
  spotlight: string
  line: string
}

const DEFAULT_VISUAL: ScenarioVisual = {
  icon: MessageCircle,
  iconBox: "bg-primary/10 text-primary",
  text: "text-primary",
  spotlight: "rgba(14, 165, 233, 0.16)",
  line: "bg-primary",
}

export const SCENARIO_VISUALS: Record<string, ScenarioVisual> = {
  "job-interview": {
    icon: Briefcase,
    iconBox: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    text: "text-cyan-700 dark:text-cyan-300",
    spotlight: "rgba(6, 182, 212, 0.16)",
    line: "bg-cyan-500",
  },
  "team-meeting": {
    icon: Users,
    iconBox: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    text: "text-orange-700 dark:text-orange-300",
    spotlight: "rgba(249, 115, 22, 0.14)",
    line: "bg-orange-500",
  },
  "service-problem": {
    icon: Headphones,
    iconBox: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    text: "text-amber-700 dark:text-amber-300",
    spotlight: "rgba(245, 158, 11, 0.14)",
    line: "bg-amber-500",
  },
  "small-talk": {
    icon: Coffee,
    iconBox: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    text: "text-emerald-700 dark:text-emerald-300",
    spotlight: "rgba(16, 185, 129, 0.14)",
    line: "bg-emerald-500",
  },
}

export function getScenarioVisual(id: string): ScenarioVisual {
  return SCENARIO_VISUALS[id] ?? DEFAULT_VISUAL
}
