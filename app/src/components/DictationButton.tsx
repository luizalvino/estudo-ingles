import { Mic, MicOff } from "lucide-react"

import { Button } from "@/components/ui/button"

export function DictationButton({
  supported,
  available,
  starting,
  recording,
  transcribing,
  disabled = false,
  onToggle,
}: {
  supported: boolean
  available: boolean
  starting: boolean
  recording: boolean
  transcribing: boolean
  disabled?: boolean
  onToggle: () => void
}) {
  const enabled =
    supported && available && !disabled && !starting && !transcribing
  const label = starting
    ? "Abrindo..."
    : transcribing
      ? "Transcrevendo..."
      : recording
        ? "Parar"
        : "Ditar"
  const ariaLabel = recording
    ? "Parar ditado"
    : transcribing
      ? "Transcrevendo áudio"
      : starting
        ? "Abrindo microfone"
        : "Ditar resposta"
  const reason = !available
    ? "Ditado local não configurado no servidor."
    : !supported
      ? "Seu navegador não consegue gravar áudio."
      : "Grava no microfone e transcreve no endpoint configurado. O áudio não é salvo."

  return (
    <Button
      type="button"
      variant={recording ? "secondary" : "outline"}
      size="sm"
      onClick={onToggle}
      disabled={!enabled}
      aria-pressed={recording}
      aria-label={ariaLabel}
      title={reason}
      className="gap-1.5"
    >
      {recording ? (
        <MicOff className="size-4" aria-hidden="true" />
      ) : (
        <Mic className="size-4" aria-hidden="true" />
      )}
      {label}
    </Button>
  )
}
