import { lessonContents, type LessonMeta } from "./conteudo.ts"

import "./aulas/second-conditional.ts"
import "./aulas/second-conditional-pratica.ts"
import "./aulas/present-perfect-continuous.ts"
import "./aulas/present-perfect-continuous-pratica.ts"
import "./aulas/past-time.ts"
import "./aulas/past-time-pratica.ts"
import "./aulas/unreal-time.ts"
import "./aulas/unreal-time-pratica.ts"
import "./aulas/modals.ts"
import "./aulas/modals-pratica.ts"
import "./aulas/greetings-farewells.ts"
import "./aulas/greetings-farewells-pratica.ts"
import "./aulas/speaking-functions.ts"
import "./aulas/speaking-functions-pratica.ts"

export type { LessonMeta }

const ORDEM_DAS_AULAS = [
  "second-conditional",
  "second-conditional-pratica",
  "present-perfect-continuous",
  "present-perfect-continuous-pratica",
  "past-time",
  "past-time-pratica",
  "unreal-time",
  "unreal-time-pratica",
  "modals",
  "modals-pratica",
  "greetings-farewells",
  "greetings-farewells-pratica",
  "speaking-functions",
  "speaking-functions-pratica",
] as const

export const lessons: LessonMeta[] = ORDEM_DAS_AULAS.map((id) => {
  const content = lessonContents[id]
  if (!content) {
    throw new Error(`Aula registrada sem conteúdo: ${id}`)
  }
  return {
    id: content.id,
    title: content.title,
    description: content.description,
  }
})

export function getLesson(id: string): LessonMeta | undefined {
  return lessons.find((lesson) => lesson.id === id)
}

export function getNeighborLessons(id: string): {
  prev: LessonMeta | undefined
  next: LessonMeta | undefined
} {
  const index = lessons.findIndex((lesson) => lesson.id === id)
  if (index === -1) return { prev: undefined, next: undefined }
  return {
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index < lessons.length - 1 ? lessons[index + 1] : undefined,
  }
}
