import { Button } from "@/compartilhado/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/compartilhado/ui/card"
import type { DrillResult, LessonProgress } from "@/funcionalidades/progresso/progresso"
import { routeHref } from "@/compartilhado/roteador"
import { cn } from "@/compartilhado/utilitarios"
import {
  getUnitStatus,
  type StudyTrack,
  type StudyUnit,
  type UnitStatus,
} from "@/conteudo/trilhas"
import { TRACK_ACCENTS } from "@/funcionalidades/catalogo/trilhas-ui"

const STATUS_LABEL: Record<UnitStatus, string> = {
  "not-started": "Não iniciada",
  "in-progress": "Em andamento",
  completed: "Concluída",
}

const STATUS_CLASS: Record<UnitStatus, string> = {
  "not-started": "border-muted-foreground/30 text-muted-foreground",
  "in-progress":
    "border-[#904d00]/30 bg-[#ffe0c2]/60 text-[#904d00] dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300",
  completed:
    "border-[#005c55]/30 bg-[#ccfaf4]/70 text-[#005c55] dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300",
}

export function CartaoUnidade({
  unit,
  lessons,
  accent,
}: {
  unit: StudyUnit
  lessons: Record<string, LessonProgress>
  accent: StudyTrack["accent"]
}) {
  const status = getUnitStatus(unit, lessons)
  const drills = [lessons[unit.theoryId]?.lastDrill, lessons[unit.practiceId]?.lastDrill]
    .filter((item): item is DrillResult => Boolean(item))
    .sort((a, b) => b.at - a.at)
  const drill = drills[0]
  const palette = TRACK_ACCENTS[accent]

  return (
    <div
      className={cn(
        "h-full rounded-lg border bg-card transition-colors hover:border-foreground/20",
        status === "in-progress" && palette.glow,
      )}
    >
      <Card className="flex h-full flex-col border-0 bg-transparent shadow-none">
        <CardHeader className="gap-2 p-4 pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">{unit.title}</CardTitle>
            <span
              className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium ${STATUS_CLASS[status]}`}
            >
              {STATUS_LABEL[status]}
            </span>
          </div>
          <CardDescription className="text-base font-medium leading-relaxed">{unit.description}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto flex flex-col gap-3 p-4 pt-2">
          {drill && drill.total > 0 && (
            <p className="text-sm font-medium text-muted-foreground">
              Último drill: {drill.correct}/{drill.total}
            </p>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm" className="w-full">
              <a href={routeHref({ name: "lesson", id: unit.theoryId })}>
                Teoria
              </a>
            </Button>
            <Button
              asChild
              variant={status === "in-progress" ? "default" : "outline"}
              size="sm"
              className="w-full"
            >
              <a href={routeHref({ name: "lesson", id: unit.practiceId })}>
                Praticar
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
