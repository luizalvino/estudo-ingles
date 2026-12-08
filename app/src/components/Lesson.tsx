import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { CoachPanel } from "@/components/CoachPanel"
import { DrillSession } from "@/components/DrillSession"
import { LessonContentView } from "@/components/LessonContent"
import {
  getTimeableExercises,
  lessonContents,
  type LessonContent,
} from "@/content"
import { getLesson, getNeighborLessons } from "@/lessons"
import { checkCoach, type CoachHealth } from "@/lib/coach"
import { routeHref } from "@/lib/router"

export function Lesson({ id }: { id: string }) {
  const lesson = getLesson(id)
  const [drill, setDrill] = useState(false)
  const [coach, setCoach] = useState<CoachHealth | null>(null)
  const [coachOpen, setCoachOpen] = useState(false)

  useEffect(() => {
    let alive = true
    checkCoach().then((health) => {
      if (alive) setCoach(health)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    setDrill(false)
    setCoachOpen(false)
  }, [id])

  if (!lesson) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="text-2xl font-bold">Aula não encontrada</h1>
        <Button asChild variant="outline">
          <a href={routeHref({ name: "catalog" })}>Voltar ao catálogo</a>
        </Button>
      </div>
    )
  }

  const { prev, next } = getNeighborLessons(id)
  const content = lessonContents[id] as LessonContent | undefined
  const hasDrill = content ? getTimeableExercises(content).length > 0 : false
  const hasSpeaking =
    content?.sections.some((section) => section.id === "fala") ?? false
  const coachAvailable = Boolean(
    coach?.ok && coach?.lessons.includes(id) && hasSpeaking,
  )

  return (
    <article className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-muted-foreground">{lesson.description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {hasDrill && !drill && !coachOpen && (
            <Button type="button" size="sm" onClick={() => setDrill(true)}>
              Iniciar treino rápido
            </Button>
          )}
          {coachAvailable && !drill && !coachOpen && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setCoachOpen(true)}
            >
              Coach de fala
            </Button>
          )}
        </div>
      </div>
      {content ? (
        drill && hasDrill ? (
          <DrillSession content={content} onExit={() => setDrill(false)} />
        ) : coachOpen && coachAvailable ? (
          <CoachPanel
            content={content}
            lessonId={id}
            hasKey={coach?.hasKey ?? false}
            onClose={() => setCoachOpen(false)}
          />
        ) : (
          <LessonContentView content={content} />
        )
      ) : (
        <p className="text-sm text-muted-foreground">Conteúdo em breve.</p>
      )}
      <nav className="flex items-center justify-between border-t pt-4">
        <div>
          {prev ? (
            <Button asChild variant="outline">
              <a href={routeHref({ name: "lesson", id: prev.id })}>
                ← {prev.title}
              </a>
            </Button>
          ) : (
            <Button asChild variant="outline">
              <a href={routeHref({ name: "catalog" })}>← Catálogo</a>
            </Button>
          )}
        </div>
        {next && (
          <Button asChild>
            <a href={routeHref({ name: "lesson", id: next.id })}>
              {next.title} →
            </a>
          </Button>
        )}
      </nav>
    </article>
  )
}
