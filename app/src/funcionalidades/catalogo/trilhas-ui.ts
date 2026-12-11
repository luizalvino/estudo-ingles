import { Layers, Mic, Target, type LucideIcon } from "lucide-react"

import type { StudyTrack } from "@/conteudo/trilhas"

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
    text: "text-[#005c55] dark:text-sky-400",
    iconBox:
      "bg-[#005c55]/10 text-[#005c55] dark:bg-sky-500/10 dark:text-sky-400",
    line: "bg-[#005c55] dark:bg-sky-500",
    nodeCompleted:
      "border-[#005c55] bg-[#005c55] text-white ring-4 ring-background dark:border-sky-500 dark:bg-sky-500",
    nodeCurrent:
      "border-[#005c55] bg-background text-[#005c55] ring-4 ring-background shadow-[0_0_24px_rgba(0,92,85,0.12)] dark:border-sky-500 dark:bg-background dark:text-sky-400 dark:shadow-[0_0_24px_rgba(14,165,233,0.12)]",
    border: "border-[#005c55]/40 dark:border-sky-500/40",
    glow: "shadow-[0_0_24px_rgba(0,92,85,0.12)] dark:shadow-[0_0_24px_rgba(14,165,233,0.12)]",
  },
  amber: {
    text: "text-[#904d00] dark:text-amber-400",
    iconBox:
      "bg-[#ffe0c2]/60 text-[#904d00] dark:bg-amber-500/10 dark:text-amber-400",
    line: "bg-[#904d00] dark:bg-amber-500",
    nodeCompleted:
      "border-[#904d00] bg-[#904d00] text-white ring-4 ring-background dark:border-amber-500 dark:bg-amber-500",
    nodeCurrent:
      "border-[#904d00] bg-background text-[#904d00] ring-4 ring-background shadow-[0_0_24px_rgba(144,77,0,0.12)] dark:border-amber-500 dark:bg-background dark:text-amber-400 dark:shadow-[0_0_24px_rgba(245,158,11,0.12)]",
    border: "border-[#904d00]/40 dark:border-amber-500/40",
    glow: "shadow-[0_0_24px_rgba(144,77,0,0.12)] dark:shadow-[0_0_24px_rgba(245,158,11,0.12)]",
  },
  emerald: {
    text: "text-[#7510c5] dark:text-emerald-400",
    iconBox:
      "bg-[#f2e2ff] text-[#7510c5] dark:bg-emerald-500/10 dark:text-emerald-400",
    line: "bg-[#7510c5] dark:bg-emerald-500",
    nodeCompleted:
      "border-[#7510c5] bg-[#7510c5] text-white ring-4 ring-background dark:border-emerald-500 dark:bg-emerald-500",
    nodeCurrent:
      "border-[#7510c5] bg-background text-[#7510c5] ring-4 ring-background shadow-[0_0_24px_rgba(117,16,197,0.12)] dark:border-emerald-500 dark:bg-background dark:text-emerald-400 dark:shadow-[0_0_24px_rgba(16,185,129,0.12)]",
    border: "border-[#7510c5]/40 dark:border-emerald-500/40",
    glow: "shadow-[0_0_24px_rgba(117,16,197,0.12)] dark:shadow-[0_0_24px_rgba(16,185,129,0.12)]",
  },
}
