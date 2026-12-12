import { useEffect, useId, useRef, useState } from "react"

import { BotaoDitado } from "@/funcionalidades/ditado/BotaoDitado"
import { PainelDebrief } from "@/funcionalidades/role-play/PainelDebrief"
import { Button } from "@/compartilhado/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/compartilhado/ui/card"
import { checkCoach } from "@/funcionalidades/coach/cliente"
import { consumeFocusPractice, focus } from "@/funcionalidades/progresso/foco"
import {
  fetchRoleplayScenarios,
  isRoleplayStarted,
  requestRoleplayDebrief,
  requestRoleplayTurn,
  type RoleplayDebrief,
  type RoleplayScenario,
  type RoleplayTurn,
} from "@/funcionalidades/role-play/cliente"
import { routeHref } from "@/compartilhado/roteador"
import { anexarTextoDitado, useDitado } from "@/funcionalidades/ditado/usarDitado"
import { cn } from "@/compartilhado/utilitarios"
import { getScenarioVisual } from "@/funcionalidades/role-play/cenarios-ui"

const TEXTAREA_CLASS =
  "min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"

const MAX_TURNS = 6

export function SessaoRolePlay({ id }: { id: string }) {
  const [scenario, setScenario] = useState<RoleplayScenario | null>(null)
  const [transcript, setTranscript] = useState<RoleplayTurn[]>([])
  const [draft, setDraft] = useState("")
  const [pending, setPending] = useState(false)
  const [pendingMessage, setPendingMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [debrief, setDebrief] = useState<RoleplayDebrief | null>(null)
  const [debriefLoading, setDebriefLoading] = useState(false)
  const [debriefError, setDebriefError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [dictationAvailable, setDictationAvailable] = useState(false)
  const [sessionFocus, setSessionFocus] = useState<string | null>(null)
  const [focusSaved, setFocusSaved] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const draftId = useId()
  const dictation = useDitado({
    onFinal: (text) => {
      setDraft((current) =>
        anexarTextoDitado(current, text).slice(0, 2000),
      )
      setError(null)
    },
  })

  const load = async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const scenarios = await fetchRoleplayScenarios()
      const found = scenarios.find((item) => item.id === id)
      if (!found) throw new Error("Cenário não encontrado.")
      setScenario(found)
      setTranscript([{ role: "coach", content: found.openingLine }])
      setDraft("")
      setError(null)
      setDebrief(null)
      setDebriefError(null)
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Não foi possível abrir o cenário.",
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (import.meta.env.VITE_COACH !== "1") {
      setLoadError(
        "O role-play está disponível apenas com o coach local. Rode make coach para usar.",
      )
      setLoading(false)
      return
    }
    if (!isRoleplayStarted(id)) {
      window.location.replace("#/roleplay")
      return
    }
    const savedFocus = focus.read()
    const shouldPractice = consumeFocusPractice(id)
    setSessionFocus(
      savedFocus && savedFocus.scenarioId === id && shouldPractice
        ? savedFocus.text
        : null,
    )
    setFocusSaved(false)
    let alive = true
    setDictationAvailable(false)
    checkCoach().then((health) => {
      if (alive) setDictationAvailable(Boolean(health?.dictation))
    })
    void load()
    return () => {
      alive = false
    }
    // Recarrega quando o cenário da rota muda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [transcript, pendingMessage, debrief, debriefLoading, debriefError])

  const studentCount = transcript.filter(
    (turn) => turn.role === "student",
  ).length
  const ended = studentCount >= MAX_TURNS
  const busy = pending || debriefLoading
  const dictationBusy =
    dictation.starting || dictation.recording || dictation.transcribing
  const canSend =
    Boolean(scenario) &&
    !busy &&
    !ended &&
    !dictationBusy &&
    draft.trim().length > 0

  const runDebrief = async (history: RoleplayTurn[]) => {
    if (!scenario) return
    setDebriefLoading(true)
    setDebriefError(null)
    setFocusSaved(false)
    try {
      setDebrief(
        await requestRoleplayDebrief({
          scenarioId: scenario.id,
          transcript: history,
          focus: sessionFocus ?? undefined,
        }),
      )
    } catch (err) {
      setDebriefError(
        err instanceof Error ? err.message : "Não foi possível gerar o debrief.",
      )
    } finally {
      setDebriefLoading(false)
    }
  }

  const saveFocus = () => {
    if (!scenario || !debrief?.nextFocus) return
    const saved = focus.save({
      text: debrief.nextFocus,
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
    })
    if (!saved) {
      setError("Não foi possível salvar o foco neste navegador.")
      return
    }
    setFocusSaved(true)
  }

  const submit = async () => {
    if (!scenario || !canSend) return
    const message = draft.trim()
    setPending(true)
    setPendingMessage(message)
    setDraft("")
    setError(null)
    try {
      const reply = await requestRoleplayTurn({
        scenarioId: scenario.id,
        transcript,
        message,
        focus: sessionFocus ?? undefined,
      })
      const next: RoleplayTurn[] = [
        ...transcript,
        { role: "student", content: message },
        { role: "coach", content: reply },
      ]
      setTranscript(next)
      setPendingMessage(null)
      if (next.filter((turn) => turn.role === "student").length >= MAX_TURNS) {
        await runDebrief(next)
      }
    } catch (err) {
      setPendingMessage(null)
      setDraft(message)
      setError(
        err instanceof Error ? err.message : "Não foi possível enviar a resposta.",
      )
    } finally {
      setPending(false)
    }
  }

  if (loading) {
    return (
      <p className="text-sm text-muted-foreground">Carregando cenário...</p>
    )
  }

  if (loadError || !scenario) {
    return (
      <Card className="shadow-none">
        <CardContent className="flex flex-col gap-3 pt-6">
          <p role="alert" className="text-sm">
            {loadError ?? "Cenário não encontrado."}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={() => void load()}>
              Tentar de novo
            </Button>
            <Button type="button" variant="outline" asChild>
              <a href={routeHref({ name: "roleplay" })}>Voltar aos cenários</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const visual = getScenarioVisual(scenario.id)
  const Icon = visual.icon

  return (
    <div className="flex flex-col gap-6">
      <Card className="shadow-none">
        <CardHeader className="p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-xl",
                  visual.iconBox,
                )}
              >
                <Icon className="size-5" />
              </span>
              <div>
                <CardTitle>{scenario.title}</CardTitle>
                <CardDescription className="text-base font-medium leading-relaxed">{scenario.description}</CardDescription>
              </div>
            </div>
            <span className="rounded-md border px-3 py-1 text-xs font-medium">
              Turno {studentCount} de {MAX_TURNS}
            </span>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 p-4 pt-0 text-base leading-relaxed">
          <div
            className="flex gap-1"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={MAX_TURNS}
            aria-valuenow={studentCount}
            aria-label="Turnos concluídos"
          >
            {Array.from({ length: MAX_TURNS }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  index < studentCount ? visual.line : "bg-border",
                )}
              />
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <p>
              <span className="font-medium">Personagem: </span>
              {scenario.persona}
            </p>
            <p>
              <span className="font-medium">Objetivo: </span>
              {scenario.goal}
            </p>
          </div>
        </CardContent>
      </Card>

      {sessionFocus && (
        <Card className="border-amber-500/40 bg-amber-500/10 shadow-none">
          <CardContent className="flex flex-col gap-1 p-3 text-base leading-relaxed">
            <p>
              <span className="font-medium">Foco desta sessão: </span>
              {sessionFocus}
            </p>
            <p className="text-xs text-muted-foreground">
              A persona vai criar oportunidades para praticar isso; as
              correções continuam no debrief.
            </p>
          </CardContent>
        </Card>
      )}

      <div
        aria-live="polite"
        className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-none"
      >
        {transcript.map((turn, index) => (
          <div
            key={index}
            className={
              turn.role === "coach"
                ? "mr-8 rounded-lg bg-muted p-3 text-base leading-relaxed font-medium"
                : "ml-8 rounded-lg bg-primary p-3 text-base leading-relaxed font-medium text-primary-foreground"
            }
          >
            <p className="mb-1 text-xs font-medium opacity-70">
              {turn.role === "coach" ? "Coach" : "Você"}
            </p>
            <p className="whitespace-pre-wrap">{turn.content}</p>
          </div>
        ))}

        {pendingMessage && (
          <div className="ml-8 rounded-lg bg-primary p-3 text-base leading-relaxed font-medium text-primary-foreground">
            <p className="mb-1 text-xs font-medium opacity-70">Você</p>
            <p className="whitespace-pre-wrap">{pendingMessage}</p>
          </div>
        )}

        {pending && (
          <p className="text-xs text-muted-foreground">
            Coach está respondendo...
          </p>
        )}

        <div ref={bottomRef} />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm"
        >
          {error}
        </p>
      )}

      {!ended && (
        <Card className="shadow-none">
          <CardContent className="flex flex-col gap-3 pt-6">
            <div className="flex flex-col gap-1 text-base">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={draftId} className="font-medium">
                  Sua resposta em inglês
                </label>
                <BotaoDitado
                  supported={dictation.supported}
                  available={dictationAvailable}
                  starting={dictation.starting}
                  recording={dictation.recording}
                  transcribing={dictation.transcribing}
                  disabled={busy || ended}
                  onToggle={dictation.toggle}
                />
              </div>
              <textarea
                id={draftId}
                className={TEXTAREA_CLASS}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault()
                    void submit()
                  }
                }}
                placeholder="Escreva como você falaria em voz alta."
                rows={3}
                maxLength={2000}
                disabled={busy}
              />
              {(dictation.starting ||
                dictation.recording ||
                dictation.transcribing) && (
                <p className="text-xs text-muted-foreground" role="status">
                  {dictation.starting
                    ? "Abrindo microfone..."
                    : dictation.recording
                      ? "Gravando... clique em Parar quando terminar."
                      : "Transcrevendo..."}
                </p>
              )}
              {dictation.error && (
                <p className="text-xs text-red-600" role="alert">
                  {dictation.error}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                Enter envia · Shift+Enter quebra linha
              </p>
              <Button
                type="button"
                onClick={() => void submit()}
                disabled={!canSend}
              >
                {pending ? "Coach respondendo..." : "Enviar"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {debriefLoading && (
        <p className="text-sm text-muted-foreground">
          Preparando o debrief dos 6 turnos...
        </p>
      )}

      {debriefError && (
        <Card className="shadow-none">
          <CardContent className="flex flex-col gap-3 pt-6">
            <p role="alert" className="text-sm">
              {debriefError}
            </p>
            <div>
              <Button
                type="button"
                onClick={() => void runDebrief(transcript)}
              >
                Tentar debrief de novo
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {debrief && (
        <PainelDebrief
          debrief={debrief}
          onSaveFocus={debrief.nextFocus ? saveFocus : undefined}
          focusSaved={focusSaved}
        />
      )}
    </div>
  )
}
