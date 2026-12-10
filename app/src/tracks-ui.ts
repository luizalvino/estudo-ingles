import { Layers, Mic, Target, type LucideIcon } from "lucide-react"

import type { StudyTrack } from "./tracks"

export type TrackAccent = StudyTrack["accent"]
export type TrackIcon = StudyTrack["icon"]

export const TRACK_ICONS: Record<TrackIcon, LucideIcon> = {
  layers: Layers,
  target: Target,
  mic: Mic,
}

export const TRACK_ACCENTS: Record<
  TrackAccent,
  {
    text: string
    iconBox: string
    line: string
    nodeCompleted: string
    nodeCurrent: string
    border: string
    glow: string
  }
> = {
  sky: {
    text: "text-sky-600 dark:text-sky-400",
    iconBox: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    line: "bg-sky-500",
    nodeCompleted:
      "border-sky-500 bg-sky-500 text-white ring-4 ring-background",
    nodeCurrent:
      "border-sky-500 bg-background text-sky-600 ring-4 ring-background shadow-[0_0_24px_rgba(14,165,233,0.12)] dark:text-sky-400",
    border: "border-sky-500/40",
    glow: "shadow-[0_0_24px_rgba(14,165,233,0.12)]",
  },
  amber: {
    text: "text-amber-600 dark:text-amber-400",
    iconBox: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    line: "bg-amber-500",
    nodeCompleted:
      "border-amber-500 bg-amber-500 text-white ring-4 ring-background",
    nodeCurrent:
      "border-amber-500 bg-background text-amber-600 ring-4 ring-background shadow-[0_0_24px_rgba(245,158,11,0.12)] dark:text-amber-400",
    border: "border-amber-500/40",
    glow: "shadow-[0_0_24px_rgba(245,158,11,0.12)]",
  },
  emerald: {
    text: "text-emerald-600 dark:text-emerald-400",
    iconBox: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    line: "bg-emerald-500",
    nodeCompleted:
      "border-emerald-500 bg-emerald-500 text-white ring-4 ring-background",
    nodeCurrent:
      "border-emerald-500 bg-background text-emerald-600 ring-4 ring-background shadow-[0_0_24px_rgba(16,185,129,0.12)] dark:text-emerald-400",
    border: "border-emerald-500/40",
    glow: "shadow-[0_0_24px_rgba(16,185,129,0.12)]",
  },
}
