import { useId, useState } from "react"

import { Button } from "@/compartilhado/ui/button"
import { Card, CardContent } from "@/compartilhado/ui/card"
import { Input } from "@/compartilhado/ui/input"
import { RadioGroup, RadioGroupItem } from "@/compartilhado/ui/radio-group"
import {
  isTimeableExercise,
  type LessonContent,
  type LessonExercise,
} from "@/conteudo/conteudo"
import { isAcceptedAnswer } from "@/compartilhado/respostas"
import {
  exerciseKey,
  progress,
  type ExerciseAttemptDetail,
  type ExerciseProgress,
  type ExerciseResult,
} from "@/funcionalidades/progresso/progresso"
import { useCountdown } from "@/compartilhado/contagem-regressiva"
import { cn } from "@/compartilhado/utilitarios"

const DEFAULT_TYPED_LIMIT_SEC = 20
const DEFAULT_QUIZ_LIMIT_SEC = 15

function TimerLabel({ seconds }: { seconds: number }) {
  return (
    <span
      role="timer"
      className={`text-base font-medium ${seconds <= 5 ? "text-red-600" : "text-muted-foreground"}`}
    >
      Tempo: {seconds}s
    </span>
  )
}

function RevealItem({
  exercise,
  initialProgress,
  onReveal,
}: {
  exercise: LessonExercise
  initialProgress?: ExerciseProgress
  onReveal?: (open: boolean) => void
}) {
  const [open, setOpen] = useState(
    initialProgress?.open ?? Boolean(initialProgress?.revealed),
  )

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-2 pt-6">
        <p className="text-base font-medium">{exercise.prompt}</p>
        {open ? (
          <>
            <p className="text-base font-medium text-green-700">{exercise.answer}</p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setOpen(false)
                onReveal?.(false)
              }}
            >
              Ocultar resposta
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setOpen(true)
              onReveal?.(true)
            }}
          >
            Ver resposta
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

function TypedExerciseItem({
  exercise,
  timed = false,
  oneShot = false,
  initialProgress,
  onResult,
}: {
  exercise: LessonExercise
  timed?: boolean
  oneShot?: boolean
  initialProgress?: ExerciseProgress
  onResult?: (result: ExerciseResult, detail?: ExerciseAttemptDetail) => void
}) {
  const [value, setValue] = useState(initialProgress?.value ?? "")
  const [result, setResult] = useState<"correct" | "incorrect" | null>(
    initialProgress?.result === "correct"
      ? "correct"
      : initialProgress?.result === "incorrect"
        ? "incorrect"
        : null,
  )
  const [timedOut, setTimedOut] = useState(
    initialProgress?.result === "timeout",
  )
  const accepted = exercise.acceptedAnswers ?? []
  const limitSec = exercise.timeLimitSec ?? DEFAULT_TYPED_LIMIT_SEC

  const secondsLeft = useCountdown({
    running: timed && result === null && !timedOut,
    limitSec,
    onExpire: () => {
      setTimedOut(true)
      onResult?.("timeout", { value })
    },
    resetKey: timed ? "on" : "off",
  })
  const locked =
    timedOut || result === "correct" || (oneShot && result !== null)

  const check = () => {
    const outcome = isAcceptedAnswer(value, accepted) ? "correct" : "incorrect"
    setResult(outcome)
    onResult?.(outcome, { value })
  }

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-2 pt-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-base font-medium">{exercise.prompt}</p>
          {timed && !locked && <TimerLabel seconds={secondsLeft} />}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            className="text-base md:text-base"
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setResult(null)
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") check()
            }}
            placeholder="Digite sua resposta"
            aria-label="Sua resposta"
            disabled={locked}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={check}
            disabled={value.trim().length === 0 || locked}
          >
            Verificar
          </Button>
        </div>
        {result === "correct" && (
          <>
            <p className="text-base font-medium text-green-700">
              Correto! {exercise.answer}
            </p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
          </>
        )}
        {result === "incorrect" && !timedOut && (
          <>
            <p className="text-base font-medium text-red-600">
              {oneShot
                ? `Não foi dessa vez. Resposta: ${exercise.answer}`
                : "Não foi dessa vez — tente de novo."}
            </p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
          </>
        )}
        {timedOut && (
          <>
            <p className="text-base font-medium text-red-600">
              Tempo esgotado! {exercise.answer}
            </p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function QuizItem({
  exercise,
  timed = false,
  oneShot = false,
  initialProgress,
  onResult,
}: {
  exercise: LessonExercise
  timed?: boolean
  oneShot?: boolean
  initialProgress?: ExerciseProgress
  onResult?: (result: ExerciseResult, detail?: ExerciseAttemptDetail) => void
}) {
  const options = exercise.options ?? []
  const [selected, setSelected] = useState<number | null>(
    typeof initialProgress?.selected === "number"
      ? initialProgress.selected
      : null,
  )
  const [timedOut, setTimedOut] = useState(
    initialProgress?.result === "timeout",
  )
  const baseId = useId()
  const correct = selected !== null && selected === exercise.correctIndex
  const limitSec = exercise.timeLimitSec ?? DEFAULT_QUIZ_LIMIT_SEC

  const secondsLeft = useCountdown({
    running: timed && selected === null && !timedOut,
    limitSec,
    onExpire: () => {
      setTimedOut(true)
      onResult?.("timeout")
    },
    resetKey: timed ? "on" : "off",
  })
  const locked = timedOut || (selected !== null && (correct || oneShot))

  const select = (value: string) => {
    const index = Number(value)
    setSelected(index)
    onResult?.(index === exercise.correctIndex ? "correct" : "incorrect", {
      selected: index,
    })
  }

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-2 pt-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-base font-medium">{exercise.prompt}</p>
          {timed && !locked && <TimerLabel seconds={secondsLeft} />}
        </div>
        <RadioGroup
          value={selected === null ? "" : String(selected)}
          onValueChange={select}
          className="flex flex-col gap-2"
          disabled={locked}
        >
          {options.map((option, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 rounded-md border p-3"
            >
              <RadioGroupItem value={String(index)} id={`${baseId}-${index}`} />
              <label
                htmlFor={`${baseId}-${index}`}
                className={cn(
                  "flex-1 text-base font-medium",
                  locked ? "cursor-not-allowed" : "cursor-pointer",
                )}
              >
                {option}
              </label>
            </div>
          ))}
        </RadioGroup>
        {selected !== null && (
          <>
            <p
              className={`text-base font-medium ${correct ? "text-green-700" : "text-red-600"}`}
            >
              {correct
                ? "Correto!"
                : oneShot
                  ? "Não foi dessa vez."
                  : "Não foi dessa vez — tente outra opção."}
            </p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
          </>
        )}
        {timedOut && (
          <>
            <p className="text-base font-medium text-red-600">
              Tempo esgotado!
            </p>
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {exercise.explanation}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export function ExecutorExercicio({
  exercise,
  timed,
  oneShot,
  initialProgress,
  onResult,
  onReveal,
}: {
  exercise: LessonExercise
  timed?: boolean
  oneShot?: boolean
  initialProgress?: ExerciseProgress
  onResult?: (result: ExerciseResult, detail?: ExerciseAttemptDetail) => void
  onReveal?: (open: boolean) => void
}) {
  if (
    exercise.options &&
    exercise.options.length > 0 &&
    exercise.correctIndex != null
  ) {
    return (
      <QuizItem
        exercise={exercise}
        timed={timed}
        oneShot={oneShot}
        initialProgress={initialProgress}
        onResult={onResult}
      />
    )
  }
  if (exercise.acceptedAnswers && exercise.acceptedAnswers.length > 0) {
    return (
      <TypedExerciseItem
        exercise={exercise}
        timed={timed}
        oneShot={oneShot}
        initialProgress={initialProgress}
        onResult={onResult}
      />
    )
  }
  return (
    <RevealItem
      exercise={exercise}
      initialProgress={initialProgress}
      onReveal={onReveal}
    />
  )
}

export function ConteudoAula({
  content,
  lessonId,
}: {
  content: LessonContent
  lessonId: string
}) {
  const [answers, setAnswers] = useState<Record<string, ExerciseProgress>>(
    () => progress.getLesson(lessonId)?.exercises ?? {},
  )
  const [readSections, setReadSections] = useState<Record<string, number>>(
    () => progress.getLesson(lessonId)?.readSections ?? {},
  )
  const exerciseKeys = content.sections.flatMap((section) =>
    (section.exercises ?? []).map((exercise) =>
      exerciseKey(section.id, exercise.prompt),
    ),
  )
  const gradedCount = content.sections.flatMap((section) =>
    (section.exercises ?? []).filter(isTimeableExercise),
  ).length
  const completed = exerciseKeys.filter((key) => answers[key]).length
  const correct = exerciseKeys.filter(
    (key) => answers[key]?.result === "correct",
  ).length
  const readCount = content.sections.filter(
    (section) => readSections[section.id] !== undefined,
  ).length

  const record = (
    key: string,
    result: ExerciseResult,
    detail?: ExerciseAttemptDetail,
  ) => {
    progress.recordExercise(lessonId, key, { result, ...detail })
    setAnswers(progress.getLesson(lessonId)?.exercises ?? {})
  }

  const recordReveal = (key: string, open: boolean) => {
    progress.recordReveal(lessonId, key, open)
    setAnswers(progress.getLesson(lessonId)?.exercises ?? {})
  }

  const toggleSectionRead = (sectionId: string, marked: boolean) => {
    progress.setSectionRead(lessonId, sectionId, marked)
    setReadSections(progress.getLesson(lessonId)?.readSections ?? {})
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="text-base font-medium leading-relaxed text-muted-foreground">{content.intro}</p>
        <p className="text-base font-medium leading-relaxed text-muted-foreground" role="status">
          Leitura: {readCount} de {content.sections.length} seções lidas
        </p>
        {exerciseKeys.length > 0 && (
          <p className="text-base font-medium leading-relaxed text-muted-foreground" role="status">
            Exercícios: {completed} de {exerciseKeys.length} concluídos
            {gradedCount > 0 && completed > 0
              ? ` · ${correct} ${correct === 1 ? "correto" : "corretos"}`
              : ""}
          </p>
        )}
      </div>
      {content.sections.map((section) => {
        const sectionRead = readSections[section.id] !== undefined
        return (
          <section key={section.id} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <Button
                type="button"
                size="sm"
                variant={sectionRead ? "secondary" : "outline"}
                aria-pressed={sectionRead}
                onClick={() => toggleSectionRead(section.id, !sectionRead)}
              >
                {sectionRead ? "Lida ✓" : "Marcar como lida"}
              </Button>
            </div>
            {section.body.map((paragraph, index) => (
              <p key={index} className="text-base font-medium leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.examples && (
              <ul className="flex flex-col gap-2">
                {section.examples.map((example, index) => (
                  <li
                    key={index}
                    className="rounded-md border p-3 text-base leading-relaxed"
                  >
                    <p className="font-medium">{example.en}</p>
                    <p className="text-muted-foreground">{example.pt}</p>
                    {example.note && (
                      <p className="mt-1 text-sm font-medium text-muted-foreground">
                        {example.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {section.exercises && (
              <div className="flex flex-col gap-3">
                {section.exercises.map((exercise, index) => {
                  const key = exerciseKey(section.id, exercise.prompt)
                  return (
                    <ExecutorExercicio
                      key={`${key}-${index}`}
                      exercise={exercise}
                      initialProgress={answers[key]}
                      onResult={(result, detail) => record(key, result, detail)}
                      onReveal={(open) => recordReveal(key, open)}
                    />
                  )
                })}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
