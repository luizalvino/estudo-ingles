import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { checkCoach } from "@/lib/coach"
import { lessons } from "@/lessons"
import { routeHref } from "@/lib/router"

export function Catalog() {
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

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Aulas</h1>
        <p className="text-sm text-muted-foreground">
          Escolha uma aula para começar a estudar
        </p>
      </div>

      {roleplayAvailable && (
        <Card>
          <CardHeader>
            <CardTitle>Role-play</CardTitle>
            <CardDescription>
              Converse por 6 turnos com um personagem e receba o feedback no
              final. Nada é salvo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href={routeHref({ name: "roleplay" })}>Abrir role-play</a>
            </Button>
          </CardContent>
        </Card>
      )}

      {lessons.map((lesson) => (
        <Card key={lesson.id}>
          <CardHeader>
            <CardTitle>{lesson.title}</CardTitle>
            <CardDescription>{lesson.description}</CardDescription>
          </CardHeader>
          <div className="px-6 pb-6">
            <Button asChild>
              <a href={routeHref({ name: "lesson", id: lesson.id })}>
                Estudar agora
              </a>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
