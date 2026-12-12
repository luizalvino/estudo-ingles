import { Button } from "@/compartilhado/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/compartilhado/ui/card"
import type { RoleplayDebrief } from "@/funcionalidades/role-play/cliente"
import { routeHref } from "@/compartilhado/roteador"

export function PainelDebrief({
  debrief,
  onSaveFocus,
  focusSaved = false,
}: {
  debrief: RoleplayDebrief
  onSaveFocus?: () => void
  focusSaved?: boolean
}) {
  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Debrief da sessão</CardTitle>
        <CardDescription>
          Feedback consolidado dos 6 turnos. Transcript e debrief não são
          salvos; você pode salvar apenas o próximo foco.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {debrief.level && (
          <div className="rounded-md border p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                {debrief.level}
              </span>
              <p className="text-xs font-medium text-muted-foreground">
                Nível estimado desta sessão
              </p>
            </div>
            {debrief.levelReason && (
              <p className="mt-2 text-base leading-relaxed">{debrief.levelReason}</p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              Estimativa para esta sessão, não uma avaliação oficial de
              proficiência.
            </p>
          </div>
        )}

        {debrief.summary && <p className="text-base leading-relaxed">{debrief.summary}</p>}

        {debrief.corrections.length > 0 && (
          <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold">Correções</h3>
            {debrief.corrections.map((correction, index) => (
              <div key={index} className="rounded-md border p-3 text-base leading-relaxed">
                <p>
                  <span className="text-muted-foreground line-through">
                    {correction.original}
                  </span>{" "}
                  → <span className="font-medium">{correction.corrected}</span>
                </p>
                {correction.why && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {correction.why}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {debrief.rewrites.length > 0 && (
          <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold">Versões C1</h3>
            {debrief.rewrites.map((rewrite, index) => (
              <div key={index} className="rounded-md border p-3 text-base leading-relaxed">
                <p className="text-muted-foreground">{rewrite.original}</p>
                <p className="mt-1 font-medium">{rewrite.c1}</p>
              </div>
            ))}
          </section>
        )}

        {debrief.nextFocus && (
          <div className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-base leading-relaxed">
            <p>
              <span className="font-medium">Próximo foco: </span>
              {debrief.nextFocus}
            </p>
            {onSaveFocus && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={onSaveFocus}
                disabled={focusSaved}
              >
                {focusSaved ? "Foco salvo ✓" : "Salvar como foco atual"}
              </Button>
            )}
          </div>
        )}

        <div>
          <Button asChild>
            <a href={routeHref({ name: "roleplay" })}>Novo role-play</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
