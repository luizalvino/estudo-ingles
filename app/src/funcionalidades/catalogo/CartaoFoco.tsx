import { Button } from "@/compartilhado/ui/button"
import { Card, CardContent } from "@/compartilhado/ui/card"
import { markFocusPractice, type StudyFocus } from "@/funcionalidades/progresso/foco"
import { markRoleplayStart } from "@/funcionalidades/role-play/cliente"
import { routeHref } from "@/compartilhado/roteador"

function formatFocusDate(at: number): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
    }).format(new Date(at))
  } catch {
    return ""
  }
}

export function CartaoFoco({
  focus,
  roleplayAvailable,
  onClear,
}: {
  focus: StudyFocus
  roleplayAvailable: boolean
  onClear: () => void
}) {
  const date = formatFocusDate(focus.at)

  return (
    <Card className="border-[#904d00]/30 bg-[#ffe0c2]/40 dark:border-amber-500/40 dark:bg-amber-500/10">
      <CardContent className="flex flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[#904d00] dark:text-amber-300">
            Foco atual
          </p>
          <p className="font-serif text-lg leading-snug italic">{focus.text}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            De {focus.scenarioTitle}
            {date ? ` · ${date}` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {roleplayAvailable ? (
            <Button asChild size="sm">
              <a
                href={routeHref({
                  name: "roleplay-session",
                  id: focus.scenarioId,
                })}
                onClick={() => {
                  markRoleplayStart(focus.scenarioId)
                  markFocusPractice(focus.scenarioId)
                }}
              >
                Praticar com foco
              </a>
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled
              title="Inicie o coach local para praticar este foco."
            >
              Praticar com foco
            </Button>
          )}
          <Button type="button" size="sm" variant="outline" onClick={onClear}>
            Limpar foco
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
