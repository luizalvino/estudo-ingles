import { useCallback, useEffect, useState } from "react"

export type Route =
  | { name: "catalog" }
  | { name: "lesson"; id: string }
  | { name: "roleplay" }
  | { name: "roleplay-session"; id: string }

export function parseHash(hash: string): Route {
  const lesson = /^#\/aula\/([\w-]+)\/?$/.exec(hash)
  if (lesson) return { name: "lesson", id: lesson[1] }
  const roleplaySession = /^#\/roleplay\/([\w-]+)\/?$/.exec(hash)
  if (roleplaySession) {
    return { name: "roleplay-session", id: roleplaySession[1] }
  }
  if (/^#\/roleplay\/?$/.test(hash)) return { name: "roleplay" }
  return { name: "catalog" }
}

export function routeHref(route: Route): string {
  if (route.name === "lesson") return `#/aula/${route.id}`
  if (route.name === "roleplay-session") return `#/roleplay/${route.id}`
  if (route.name === "roleplay") return "#/roleplay"
  return "#/"
}

export function useRoute(): readonly [Route, (route: Route) => void] {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(window.location.hash)
  )

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])

  const navigate = useCallback((next: Route) => {
    window.location.hash = routeHref(next)
  }, [])

  return [route, navigate] as const
}
