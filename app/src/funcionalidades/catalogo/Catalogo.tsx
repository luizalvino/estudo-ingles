import { useEffect, useState } from "react"

import { ArrowRight } from "lucide-react"

import { TextoGradiente } from "@/compartilhado/efeitos/TextoGradiente"
import { BarraProgresso } from "@/compartilhado/efeitos/BarraProgresso"
import { ContadorAnimado } from "@/compartilhado/efeitos/ContadorAnimado"
import { CartaoFoco } from "@/funcionalidades/catalogo/CartaoFoco"
import { SecaoTrilha } from "@/funcionalidades/catalogo/SecaoTrilha"
import { Button } from "@/compartilhado/ui/button"
import { Card, CardContent } from "@/compartilhado/ui/card"
import { checkCoach } from "@/funcionalidades/coach/cliente"
import { focus, type StudyFocus } from "@/funcionalidades/progresso/foco"
import { getLesson } from "@/conteudo/catalogo-aulas"
import { progress, type DrillResult, type ProgressState } from "@/funcionalidades/progresso/progresso"
import { routeHref } from "@/compartilhado/roteador"
import { studyTracks, trackedLessonIds } from "@/conteudo/trilhas"

function getLatestDrill(
  state: ProgressState,
): { id: string; drill: DrillResult } | null {
  let latest: { id: string; drill: DrillResult } | null = null
  for (const [id, lesson] of Object.entries(state.lessons)) {
    if (!lesson.lastDrill) continue
    if (!trackedLessonIds.includes(id)) continue
    if (!latest || lesson.lastDrill.at > latest.drill.at) {
      latest = { id, drill: lesson.lastDrill }
    }
  }
  return latest
}

export function Catalogo() {
  const [state] = useState<ProgressState>(() => progress.read())
  const [currentFocus, setCurrentFocus] = useState<StudyFocus | null>(() =>
    focus.read(),
  )
  const [roleplayAvailable, setRoleplayAvailable] = useState(false)

  useEffect(() => {
    let active = true
    void checkCoach().then((health) => {
      if (active) setRoleplayAvailable(health?.roleplay === true)
    })
    return () => {
      active = false
    }
  }, [])

  const totalLessons = trackedLessonIds.length
  const completedLessons = trackedLessonIds.filter(
    (id) => state.lessons[id]?.completed,
  ).length
  const percent = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0

  const lastLessonId =
    state.lastLessonId && trackedLessonIds.includes(state.lastLessonId)
      ? state.lastLessonId
      : null
  const lastLesson = lastLessonId ? getLesson(lastLessonId) : undefined
  const firstUnit = studyTracks[0]?.units[0]
  const fallbackLesson = firstUnit ? getLesson(firstUnit.theoryId) : undefined
  const continueLesson = lastLesson ?? fallbackLesson
  const continueId = lastLesson?.id ?? firstUnit?.theoryId
  const latestDrill = getLatestDrill(state)

  return (
    <div className="flex flex-col gap-10 lg:gap-14">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Plano de estudo
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Seu caminho para o{" "}
              <TextoGradiente>C1</TextoGradiente>
            </h1>
            <p className="mt-2 max-w-md text-base font-medium leading-relaxed text-muted-foreground">
              Trilhas curtas de teoria, prática e fala. O progresso fica só
              neste navegador.
            </p>
          </div>

          <Card>
            <CardContent className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between gap-2 text-base">
                <p>
                  <ContadorAnimado
                    value={completedLessons}
                    className="font-semibold"
                  />{" "}
                  de {totalLessons} aulas concluídas
                </p>
                <p className="text-muted-foreground">
                  <ContadorAnimado value={percent} />%
                </p>
              </div>
              <BarraProgresso
                value={completedLessons}
                max={totalLessons}
                label="Aulas concluídas"
              />
              {latestDrill && (
                <p className="text-sm font-medium text-muted-foreground">
                  Último treino: {latestDrill.drill.correct}/
                  {latestDrill.drill.total} em{" "}
                  {getLesson(latestDrill.id)?.title ?? latestDrill.id}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          {continueLesson && continueId && (
            <div className="rounded-xl border border-primary/30 shadow-[0_0_24px_rgba(0,92,85,0.12)] transition-shadow hover:shadow-[0_0_28px_rgba(0,92,85,0.18)] dark:shadow-[0_0_24px_rgba(6,182,212,0.12)] dark:hover:shadow-[0_0_28px_rgba(6,182,212,0.18)]">
              <Card className="rounded-xl border-0 bg-primary/5 shadow-none">
                <CardContent className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-primary">
                      {lastLesson
                        ? "Continuar de onde parei"
                        : "Comece por aqui"}
                    </p>
                    <h2 className="text-lg font-semibold">
                      {continueLesson.title}
                    </h2>
                    <p className="text-base font-medium leading-relaxed text-muted-foreground">
                      {continueLesson.description}
                    </p>
                  </div>
                  <Button asChild className="shrink-0">
                    <a href={routeHref({ name: "lesson", id: continueId })}>
                      {lastLesson ? "Continuar" : "Começar"}
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {currentFocus && (
            <CartaoFoco
              focus={currentFocus}
              roleplayAvailable={roleplayAvailable}
              onClear={() => {
                focus.clear()
                setCurrentFocus(null)
              }}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-10 lg:gap-12">
        {studyTracks.map((track) => (
          <SecaoTrilha
            key={track.id}
            track={track}
            lessons={state.lessons}
            roleplayAvailable={roleplayAvailable}
          />
        ))}
      </div>
    </div>
  )
}
