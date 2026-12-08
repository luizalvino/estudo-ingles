import { StudyUnitCard } from "@/components/StudyUnitCard"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { LessonProgress } from "@/lib/progress"
import { routeHref } from "@/lib/router"
import { countCompletedUnits, type StudyTrack } from "@/tracks"

function RoleplayCard() {
  return (
    <Card className="border-primary/40 bg-primary/5">
      <CardContent className="flex h-full flex-col justify-between gap-3 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
            Coach de fala
          </p>
          <h3 className="text-base font-semibold">Role-play</h3>
          <p className="text-sm text-muted-foreground">
            4 cenários · 6 turnos · debrief no final. Nada é salvo.
          </p>
        </div>
        <div>
          <Button asChild size="sm">
            <a href={routeHref({ name: "roleplay" })}>Abrir role-play</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function TrackSection({
  track,
  index,
  lessons,
  roleplayAvailable,
}: {
  track: StudyTrack
  index: number
  lessons: Record<string, LessonProgress>
  roleplayAvailable: boolean
}) {
  const completedUnits = countCompletedUnits(track.units, lessons)

  return (
    <section
      className="flex flex-col gap-3"
      aria-labelledby={`track-${track.id}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Trilha {String(index + 1).padStart(2, "0")}
          </p>
          <h2 id={`track-${track.id}`} className="text-xl font-semibold">
            {track.title}
          </h2>
          <p className="text-sm text-muted-foreground">{track.description}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          {completedUnits} de {track.units.length} unidades
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {track.units.map((unit) => (
          <StudyUnitCard key={unit.id} unit={unit} lessons={lessons} />
        ))}
        {track.roleplay && roleplayAvailable && <RoleplayCard />}
      </div>
    </section>
  )
}
