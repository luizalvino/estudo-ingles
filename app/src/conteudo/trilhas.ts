import type { LessonProgress } from "@/funcionalidades/progresso/progresso"

export interface StudyUnit {
  id: string
  title: string
  description: string
  theoryId: string
  practiceId: string
}

export interface StudyTrack {
  id: string
  title: string
  description: string
  units: StudyUnit[]
  roleplay?: boolean
  accent: "sky" | "amber" | "emerald"
  icon: "layers" | "target" | "mic"
}

export const studyTracks: StudyTrack[] = [
  {
    id: "base",
    title: "Base sólida",
    description:
      "As estruturas que você usa o tempo todo — e que precisam sair sem pensar.",
    accent: "sky",
    icon: "layers",
    units: [
      {
        id: "second-conditional",
        title: "Second Conditional",
        description:
          "Hipóteses no presente e no futuro, do entendimento à fala.",
        theoryId: "second-conditional",
        practiceId: "second-conditional-pratica",
      },
      {
        id: "present-perfect-continuous",
        title: "Present Perfect Continuous",
        description:
          "Duração até o presente: forma, since/for e o contraste com o simple.",
        theoryId: "present-perfect-continuous",
        practiceId: "present-perfect-continuous-pratica",
      },
      {
        id: "past-time",
        title: "Past Time",
        description:
          "Narrar o que aconteceu antes de agora: simple, continuous e perfect.",
        theoryId: "past-time",
        practiceId: "past-time-pratica",
      },
    ],
  },
  {
    id: "c1",
    title: "Precisão C1",
    description:
      "Nuance e registro para sair do B2: hipóteses irreais, modais e escolhas de tom.",
    accent: "amber",
    icon: "target",
    units: [
      {
        id: "unreal-time",
        title: "Unreal Time",
        description:
          "Hipóteses irreais, arrependimentos e pedidos educados com naturalidade.",
        theoryId: "unreal-time",
        practiceId: "unreal-time-pratica",
      },
      {
        id: "modals",
        title: "Modals",
        description:
          "Habilidade, permissão, obrigação e certeza — com o grau certo de força.",
        theoryId: "modals",
        practiceId: "modals-pratica",
      },
    ],
  },
  {
    id: "conversa",
    title: "Conversação",
    description:
      "Transforme estrutura em fala natural — e pratique com o coach.",
    roleplay: true,
    accent: "emerald",
    icon: "mic",
    units: [
      {
        id: "speaking-functions",
        title: "Fala funcional",
        description:
          "Hedging, discordância educada, ganhar tempo e reformular em tempo real.",
        theoryId: "speaking-functions",
        practiceId: "speaking-functions-pratica",
      },
    ],
  },
]

export const studyUnits = studyTracks.flatMap((track) => track.units)

export const trackedLessonIds = studyUnits.flatMap((unit) => [
  unit.theoryId,
  unit.practiceId,
])

export type UnitStatus = "not-started" | "in-progress" | "completed"

export function getUnitStatus(
  unit: StudyUnit,
  lessons: Record<string, LessonProgress>,
): UnitStatus {
  const theory = lessons[unit.theoryId]
  const practice = lessons[unit.practiceId]
  if (theory?.completed && practice?.completed) return "completed"
  if (
    theory?.visited ||
    practice?.visited ||
    theory?.completed ||
    practice?.completed
  ) {
    return "in-progress"
  }
  return "not-started"
}

export function countCompletedUnits(
  units: StudyUnit[],
  lessons: Record<string, LessonProgress>,
): number {
  return units.filter((unit) => getUnitStatus(unit, lessons) === "completed")
    .length
}
