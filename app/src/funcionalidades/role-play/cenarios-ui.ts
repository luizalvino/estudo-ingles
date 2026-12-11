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
  line: string
}

const DEFAULT_VISUAL: ScenarioVisual = {
  icon: MessageCircle,
  iconBox: "bg-primary/10 text-primary",
  line: "bg-primary",
}

export const SCENARIO_VISUALS: Record<string, ScenarioVisual> = {
  "job-interview": {
    icon: Briefcase,
    iconBox: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    line: "bg-cyan-500",
  },
  "team-meeting": {
    icon: Users,
    iconBox: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    line: "bg-orange-500",
  },
  "service-problem": {
    icon: Headphones,
    iconBox: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    line: "bg-amber-500",
  },
  "small-talk": {
    icon: Coffee,
    iconBox: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    line: "bg-emerald-500",
  },
}

export function getScenarioVisual(id: string): ScenarioVisual {
  return SCENARIO_VISUALS[id] ?? DEFAULT_VISUAL
}
