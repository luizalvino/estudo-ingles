import { Check, Mic } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

import { CartaoUnidade } from "@/funcionalidades/catalogo/CartaoUnidade"
import { Button } from "@/compartilhado/ui/button"
import { Card, CardContent } from "@/compartilhado/ui/card"
import type { LessonProgress } from "@/funcionalidades/progresso/progresso"
import { routeHref } from "@/compartilhado/roteador"
import { cn } from "@/compartilhado/utilitarios"
import {
  countCompletedUnits,
  getUnitStatus,
  type StudyTrack,
  type StudyUnit,
  type UnitStatus,
} from "@/conteudo/trilhas"
import { TRACK_ACCENTS, TRACK_ICONS } from "@/funcionalidades/catalogo/trilhas-ui"

const COLUMNS: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
}

function TimelineStep({
  index,
  status,
  accent,
  isRoleplay = false,
  children,
}: {
  index: number
  status: UnitStatus
  accent: StudyTrack["accent"]
  isRoleplay?: boolean
  children: ReactNode
}) {
  const reduce = useReducedMotion()
  const palette = TRACK_ACCENTS[accent]
  const nodeClass =
    status === "completed"
      ? palette.nodeCompleted
      : status === "in-progress" || isRoleplay
        ? palette.nodeCurrent
        : "border-border bg-background text-muted-foreground"

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="relative pl-12 md:pl-0 md:pt-12"
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-4 flex size-8 items-center justify-center rounded-full border text-xs font-semibold md:left-1/2 md:top-0 md:-translate-x-1/2",
          nodeClass,
        )}
      >
        {isRoleplay ? (
          <Mic className="size-4" />
        ) : status === "completed" ? (
          <Check className="size-4" />
        ) : (
          index + 1
        )}
      </span>
      {children}
    </motion.div>
  )
}

function RoleplayCard({ accent }: { accent: StudyTrack["accent"] }) {
  const palette = TRACK_ACCENTS[accent]

  return (
    <div className={cn("h-full rounded-xl border", palette.border, palette.glow)}>
      <Card className="h-full rounded-xl border-0 bg-[#f2e2ff]/40 shadow-none dark:bg-emerald-500/5">
        <CardContent className="flex h-full flex-col justify-between gap-3 p-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg",
                  palette.iconBox,
                )}
              >
                <Mic className="size-4" />
              </span>
              <p
                className={cn(
                  "text-[11px] font-medium uppercase tracking-wide",
                  palette.text,
                )}
              >
                Coach de fala
              </p>
            </div>
            <h3 className="mt-2 text-base font-semibold">Role-play</h3>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              4 cenários · 6 turnos · debrief no final. Nada é salvo.
            </p>
          </div>
          <div>
            <Button
              asChild
              size="sm"
              className="bg-[#7510c5] text-white hover:bg-[#8f39df] dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
            >
              <a href={routeHref({ name: "roleplay" })}>Abrir role-play</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function UnitStep({
  unit,
  index,
  lessons,
  accent,
}: {
  unit: StudyUnit
  index: number
  lessons: Record<string, LessonProgress>
  accent: StudyTrack["accent"]
}) {
  return (
    <TimelineStep
      index={index}
      status={getUnitStatus(unit, lessons)}
      accent={accent}
    >
      <CartaoUnidade unit={unit} lessons={lessons} accent={accent} />
    </TimelineStep>
  )
}

export function SecaoTrilha({
  track,
  lessons,
  roleplayAvailable,
}: {
  track: StudyTrack
  lessons: Record<string, LessonProgress>
  roleplayAvailable: boolean
}) {
  const reduce = useReducedMotion()
  const palette = TRACK_ACCENTS[track.accent]
  const Icon = TRACK_ICONS[track.icon]
  const completedUnits = countCompletedUnits(track.units, lessons)
  const unitCount = track.units.length + (track.roleplay && roleplayAvailable ? 1 : 0)
  const lineProgress =
    completedUnits === 0
      ? 0
      : completedUnits === track.units.length
        ? 1
        : (completedUnits - 0.5) / track.units.length

  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby={`track-${track.id}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl",
              palette.iconBox,
            )}
          >
            <Icon className="size-5" />
          </span>
          <div>
            <h2 id={`track-${track.id}`} className="text-xl font-semibold">
              {track.title}
            </h2>
            <p className="max-w-2xl text-base font-medium leading-relaxed text-muted-foreground">
              {track.description}
            </p>
          </div>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          {completedUnits} de {track.units.length} unidades
        </p>
      </div>

      <div className="relative">
        <div className="absolute bottom-4 left-4 top-4 w-px bg-border md:hidden" />
        <motion.div
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: lineProgress }}
          transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
          className={cn(
            "absolute bottom-4 left-4 top-4 w-px origin-top md:hidden",
            palette.line,
          )}
        />

        <div className="absolute left-0 right-0 top-4 hidden h-px bg-border md:block" />
        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: lineProgress }}
          transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
          className={cn(
            "absolute left-0 right-0 top-4 hidden h-px origin-left md:block",
            palette.line,
          )}
        />

        <div className={cn("grid gap-4", COLUMNS[unitCount] ?? "md:grid-cols-2")}>
          {track.units.map((unit, unitIndex) => (
            <UnitStep
              key={unit.id}
              unit={unit}
              index={unitIndex}
              lessons={lessons}
              accent={track.accent}
            />
          ))}
          {track.roleplay && roleplayAvailable && (
            <TimelineStep
              index={track.units.length}
              status="not-started"
              accent={track.accent}
              isRoleplay
            >
              <RoleplayCard accent={track.accent} />
            </TimelineStep>
          )}
        </div>
      </div>
    </section>
  )
}
