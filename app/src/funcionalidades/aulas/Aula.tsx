import { useEffect, useState } from "react"

import { Button } from "@/compartilhado/ui/button"
import { PainelCoach } from "@/funcionalidades/coach/PainelCoach"
import { SessaoTreino } from "@/funcionalidades/aulas/treino-rapido/SessaoTreino"
import { ConteudoAula } from "@/funcionalidades/aulas/ConteudoAula"
import {
  getTimeableExercises,
  lessonContents,
  type LessonContent,
} from "@/conteudo/conteudo"
import { getLesson, getNeighborLessons } from "@/conteudo/catalogo-aulas"
import { checkCoach, type CoachHealth } from "@/funcionalidades/coach/cliente"
import { progress } from "@/funcionalidades/progresso/progresso"
import { routeHref } from "@/compartilhado/roteador"

export function Aula({ id }: { id: string }) {
  const lesson = getLesson(id)
  const [drill, setDrill] = useState(false)
  const [coach, setCoach] = useState<CoachHealth | null>(null)
  const [coachOpen, setCoachOpen] = useState(false)
  const [completed, setCompleted] = useState(false)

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
    if (!getLesson(id)) return
    progress.recordVisit(id)
    setCompleted(progress.getLesson(id)?.completed ?? false)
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
  const exerciseCount =
    content?.sections.reduce(
      (total, section) => total + (section.exercises?.length ?? 0),
      0,
    ) ?? 0

  const toggleCompleted = () => {
    const next = !completed
    progress.setCompleted(id, next)
    setCompleted(next)
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 border-b pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Aula
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              {lesson.title}
            </h1>
            <p className="mt-1 max-w-2xl text-base font-medium leading-relaxed text-muted-foreground">
              {lesson.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button
              type="button"
              size="sm"
              variant={completed ? "secondary" : "outline"}
              aria-pressed={completed}
              onClick={toggleCompleted}
            >
              {completed ? "Concluída ✓" : "Marcar como concluída"}
            </Button>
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
        {content && (
          <p className="text-sm font-medium text-muted-foreground">
            {content.sections.length} seções
            {exerciseCount > 0 ? ` · ${exerciseCount} exercícios` : ""}
          </p>
        )}
      </header>
      {content ? (
        drill && hasDrill ? (
          <SessaoTreino
            content={content}
            onExit={() => setDrill(false)}
            onFinish={(summary) => progress.recordDrill(id, summary)}
          />
        ) : coachOpen && coachAvailable ? (
          <PainelCoach
            content={content}
            lessonId={id}
            hasKey={coach?.hasKey ?? false}
            dictationAvailable={Boolean(coach?.dictation)}
            onClose={() => setCoachOpen(false)}
          />
        ) : (
          <ConteudoAula key={id} lessonId={id} content={content} />
        )
      ) : (
        <p className="text-base font-medium text-muted-foreground">Conteúdo em breve.</p>
      )}
      <nav className="flex items-center justify-between border-t pt-6">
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
