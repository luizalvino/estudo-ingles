import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  fetchRoleplayScenarios,
  markRoleplayStart,
  type RoleplayScenario,
} from "@/lib/roleplay"
import { routeHref } from "@/lib/router"

export function Roleplay() {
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
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Role-play</h1>
        <p className="text-sm text-muted-foreground">
          Converse por 6 turnos com um personagem. As correções aparecem só no
          debrief final, e nada é salvo.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground">Carregando cenários...</p>
      )}

      {error && (
        <Card>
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

      {scenarios?.map((scenario) => (
        <Card key={scenario.id}>
          <CardHeader>
            <CardTitle>{scenario.title}</CardTitle>
            <CardDescription>{scenario.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm">
              <span className="font-medium">Objetivo: </span>
              {scenario.goal}
            </p>
            <div>
              <Button asChild>
                <a
                  href={routeHref({ name: "roleplay-session", id: scenario.id })}
                  onClick={() => markRoleplayStart(scenario.id)}
                >
                  Começar
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
