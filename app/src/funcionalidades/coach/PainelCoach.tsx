import { useId, useState } from "react"

import { BotaoDitado } from "@/funcionalidades/ditado/BotaoDitado"
import { Button } from "@/compartilhado/ui/button"
import { Card, CardContent } from "@/compartilhado/ui/card"
import type { LessonContent } from "@/conteudo/conteudo"
import {
  requestCoach,
  type CoachFeedback,
} from "@/funcionalidades/coach/cliente"
import { anexarTextoDitado, useDitado } from "@/funcionalidades/ditado/usarDitado"

const TEXTAREA_CLASS =
  "min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"

const SELECT_CLASS =
  "h-9 w-full cursor-pointer rounded-md border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"

function looksLikeJson(text: string): boolean {
  const trimmed = text.trim()
  return trimmed.startsWith("{") || trimmed.startsWith("[")
}

export function PainelCoach({
  content,
  lessonId,
  hasKey,
  dictationAvailable,
  onClose,
}: {
  content: LessonContent
  lessonId: string
  hasKey: boolean
  dictationAvailable: boolean
  onClose: () => void
}) {
  const speaking = content.sections.find((section) => section.id === "fala")
  const prompts = speaking?.exercises ?? []
  const [selected, setSelected] = useState(0)
  const [answer, setAnswer] = useState("")
  const [feedback, setFeedback] = useState<CoachFeedback | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const answerId = useId()
  const dictation = useDitado({
    onFinal: (text) => {
      setAnswer((current) =>
        anexarTextoDitado(current, text).slice(0, 2000),
      )
      setFeedback(null)
      setError(null)
    },
  })

  if (prompts.length === 0) return null

  const prompt = prompts[selected]?.prompt ?? ""
  const dictationBusy =
    dictation.starting || dictation.recording || dictation.transcribing
  const canSubmit =
    hasKey && answer.trim().length > 0 && !loading && !dictationBusy
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0
  const shortSample = wordCount > 0 && wordCount < 30

  const submit = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await requestCoach({
        lessonId,
        prompt,
        answer: answer.trim(),
      })
      setFeedback(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-4 pt-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Coach de fala</h2>
            <p className="text-sm font-medium text-muted-foreground">
              Sugestão de IA — não é um gabarito. Seu texto não é salvo.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Fechar coach
          </Button>
        </div>

        {!hasKey && (
          <p className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-base leading-relaxed">
            Configure <code>OPENCODE_API_KEY</code> no <code>.env</code> e
            reinicie o <code>make coach</code> para usar o coach.
          </p>
        )}

        <label className="flex flex-col gap-1 text-base">
          <span className="font-medium">Situação</span>
          <select
            className={SELECT_CLASS}
            value={selected}
            onChange={(event) => {
              setSelected(Number(event.target.value))
              setFeedback(null)
              setError(null)
            }}
            disabled={loading}
          >
            {prompts.map((item, index) => (
              <option key={index} value={index}>
                {item.prompt}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col gap-1 text-base">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={answerId} className="font-medium">
              O que você diria em voz alta?
            </label>
            <BotaoDitado
              supported={dictation.supported}
              available={dictationAvailable}
              starting={dictation.starting}
              recording={dictation.recording}
              transcribing={dictation.transcribing}
              disabled={loading || !hasKey}
              onToggle={dictation.toggle}
            />
          </div>
          <textarea
            id={answerId}
            className={TEXTAREA_CLASS}
            value={answer}
            onChange={(event) => {
              setAnswer(event.target.value)
              setFeedback(null)
              setError(null)
            }}
            placeholder="Escreva sua resposta em inglês, como você falaria."
            rows={4}
            disabled={loading || !hasKey}
          />
          {(dictation.starting ||
            dictation.recording ||
            dictation.transcribing) && (
            <p className="text-sm text-muted-foreground" role="status">
              {dictation.starting
                ? "Abrindo microfone..."
                : dictation.recording
                  ? "Gravando... clique em Parar quando terminar."
                  : "Transcrevendo..."}
            </p>
          )}
          {dictation.error && (
            <p className="text-sm text-red-600" role="alert">
              {dictation.error}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" onClick={submit} disabled={!canSubmit}>
            {loading ? "Pedindo feedback..." : "Pedir feedback"}
          </Button>
          {answer.length > 0 && !loading && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setAnswer("")
                setFeedback(null)
                setError(null)
              }}
            >
              Limpar
            </Button>
          )}
        </div>

        {error && (
          <p className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-base leading-relaxed text-red-700 dark:text-red-300">
            {error}
          </p>
        )}

        {feedback && (
          <div className="flex flex-col gap-3" aria-live="polite">
            {feedback.level && (
              <div className="rounded-md border p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                    {feedback.level}
                  </span>
                  <p className="text-xs font-medium text-muted-foreground">
                    Nível estimado desta resposta
                  </p>
                </div>
                {feedback.levelReason && (
                  <p className="mt-2 text-base leading-relaxed">{feedback.levelReason}</p>
                )}
                <p className="mt-2 text-sm text-muted-foreground">
                  Estimativa para este texto, não uma avaliação oficial de
                  proficiência.
                </p>
                {shortSample && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Amostra curta: a estimativa é menos precisa.
                  </p>
                )}
              </div>
            )}

            <div className="rounded-md border p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Versão C1 sugerida
              </p>
              <p className="text-base font-medium leading-relaxed">
                {looksLikeJson(feedback.modelAnswer)
                  ? "O coach retornou um formato inesperado. Tente de novo."
                  : feedback.modelAnswer}
              </p>
            </div>

            {feedback.corrections.length > 0 && (
              <div className="rounded-md border p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Correções
                </p>
                <ul className="mt-2 flex flex-col gap-2">
                  {feedback.corrections.map((item, index) => (
                    <li key={index} className="text-base leading-relaxed">
                      <p>
                        <span className="text-red-600 line-through">
                          {item.original}
                        </span>{" "}
                        → <span className="text-green-700">{item.corrected}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">{item.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {feedback.followUp && (
              <div className="rounded-md border p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Continue a conversa
                </p>
                <p className="text-base font-medium leading-relaxed">{feedback.followUp}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
