export interface LessonMeta {
  id: string
  title: string
  description: string
}

export const lessons: LessonMeta[] = [
  {
    id: "second-conditional",
    title: "Second Conditional",
    description: "Situações hipotéticas no presente e no futuro",
  },
  {
    id: "second-conditional-pratica",
    title: "Second Conditional na prática",
    description: "Treino pesado com correção imediata: aquecimento, quiz e reescritas",
  },
  {
    id: "present-perfect-continuous",
    title: "Present Perfect Continuous",
    description: "Ações em duração até o presente: forma, since/for e simple vs continuous",
  },
  {
    id: "present-perfect-continuous-pratica",
    title: "Present Perfect Continuous na prática",
    description: "Treino pesado com correção imediata: aquecimento, quiz e diálogos",
  },
  {
    id: "past-time",
    title: "Past Time",
    description: "Past simple, continuous e perfect: narrar o que aconteceu antes de agora",
  },
  {
    id: "past-time-pratica",
    title: "Past Time na prática",
    description: "Treino pesado com correção imediata: aquecimento, quiz e completions",
  },
  {
    id: "unreal-time",
    title: "Unreal Time",
    description: "Hipóteses, arrependimentos e pedidos educados: wish, it's time e as if",
  },
  {
    id: "unreal-time-pratica",
    title: "Unreal Time na prática",
    description: "Aquecimento, quiz e bloco de fala para treinar hipóteses e polidez",
  },
  {
    id: "modals",
    title: "Modals",
    description: "Habilidade, permissão, obrigação e certeza: nuance para falar",
  },
  {
    id: "modals-pratica",
    title: "Modals na prática",
    description: "Aquecimento, quiz e bloco de fala com modais e semi-modais",
  },
  {
    id: "speaking-functions",
    title: "Fala funcional",
    description: "Hedging, discordância educada, ganhar tempo e reformular",
  },
  {
    id: "speaking-functions-pratica",
    title: "Fala funcional na prática",
    description: "Quiz de adequação e bloco de fala para conversar em C1",
  },
]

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
