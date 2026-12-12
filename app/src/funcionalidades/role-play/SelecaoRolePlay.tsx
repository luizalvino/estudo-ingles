import { useEffect, useState } from "react"

import { Button } from "@/compartilhado/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/compartilhado/ui/card"
import {
  fetchRoleplayScenarios,
  markRoleplayStart,
  type RoleplayScenario,
} from "@/funcionalidades/role-play/cliente"
import { routeHref } from "@/compartilhado/roteador"
import { cn } from "@/compartilhado/utilitarios"
import { getScenarioVisual } from "@/funcionalidades/role-play/cenarios-ui"

export function SelecaoRolePlay() {
  const [scenarios, setScenarios] = useState<RoleplayScenario[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      setScenarios(await fetchRoleplayScenarios())
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Não foi possível carregar o role-play.",
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-primary">
          Prática de fala
        </p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Role-play</h1>
            <p className="mt-1 max-w-2xl text-base font-medium leading-relaxed text-muted-foreground">
              Converse por 6 turnos com um personagem. As correções aparecem
              só no debrief final, e nada é salvo.
            </p>
          </div>
          <span className="rounded-md border px-3 py-1 text-xs text-muted-foreground">
            {scenarios ? `${scenarios.length} cenários · ` : ""}6 turnos ·
            debrief
          </span>
        </div>
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground">Carregando cenários...</p>
      )}

      {error && (
        <Card className="shadow-none">
          <CardContent className="flex flex-col gap-3 pt-6">
            <p role="alert" className="text-sm">
              {error}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={() => void load()}>
                Tentar de novo
              </Button>
              <Button type="button" variant="outline" asChild>
                <a href={routeHref({ name: "catalog" })}>Voltar ao catálogo</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {scenarios?.map((scenario) => {
          const visual = getScenarioVisual(scenario.id)
          const Icon = visual.icon
          return (
            <div
              key={scenario.id}
              className="rounded-xl border bg-card transition-colors hover:border-foreground/20"
            >
              <Card className="flex h-full flex-col border-0 bg-transparent shadow-none">
                <CardHeader className="gap-3 p-4 pb-2">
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
                      <CardTitle className="text-base">
                        {scenario.title}
                      </CardTitle>
                      <CardDescription className="text-base font-medium leading-relaxed">{scenario.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto flex flex-col gap-3 p-4 pt-2">
                  <p className="text-base leading-relaxed">
                    <span className="font-medium">Objetivo: </span>
                    {scenario.goal}
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <a
                      href={routeHref({
                        name: "roleplay-session",
                        id: scenario.id,
                      })}
                      onClick={() => markRoleplayStart(scenario.id)}
                    >
                      Começar
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>
    </div>
  )
}
