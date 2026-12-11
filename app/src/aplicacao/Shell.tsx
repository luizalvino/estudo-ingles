import type { ReactNode } from "react"

import { BotaoTema } from "@/compartilhado/BotaoTema"
import { routeHref } from "@/compartilhado/roteador"

export function Shell({
  children,
  wide = false,
}: {
  children: ReactNode
  wide?: boolean
}) {
  const width = wide ? "max-w-[1120px]" : "max-w-3xl"
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b">
        <div className={`mx-auto flex ${width} items-center justify-between p-4`}>
          <a href={routeHref({ name: "catalog" })} className="font-semibold">
            Estudo de Inglês
          </a>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Gramática</span>
            <BotaoTema />
          </div>
        </div>
      </header>
      <main className={`mx-auto ${width} p-4 pb-16`}>{children}</main>
    </div>
  )
}
