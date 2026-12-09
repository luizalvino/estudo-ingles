# Design

## Context

Ver `proposal.md` — Why. O Ungoogled Chromium remove o serviço de fala do Google, então a Web Speech API não é uma base confiável. O app já tem um servidor Node local, `ffmpeg` instalado e ferramentas de build. A máquina não tem GPU NVIDIA; a transcrição precisa ser leve em CPU.

## Goals / Non-Goals

**Goals:**

- Ditado funcional no Ungoogled Chromium, com áudio processado localmente.
- Contrato `POST /api/transcribe` que possa ser servido por um Cloudflare Worker depois.
- Anexar texto sem enviar, com estados de gravação/transcrição e erros claros.
- Não persistir áudio e apagar arquivos temporários.

**Non-Goals:**

- Implementar/deployar o Worker nesta change.
- Streaming em tempo real ou transcrição parcial.
- Pontuação de pronúncia, tradução ou português.
- Rodar o modelo dentro do navegador.

## Decisions

### Gravação no navegador com MediaRecorder

O hook `useDictation` usa `navigator.mediaDevices.getUserMedia({ audio: true })` e `MediaRecorder`. Ele tenta `audio/webm;codecs=opus`, depois `audio/webm` e `audio/ogg;codecs=opus`; se nenhum for suportado, o ditado fica indisponível. Ao parar, monta um `Blob`, envia para o endpoint e libera as tracks do microfone.

**Por quê:** `MediaRecorder` é nativo e funciona no Chromium sem dependência. **Alternativa rejeitada:** Web Speech API — depende do serviço do Google e não funciona no Ungoogled.

### Endpoint local com ffmpeg + whisper.cpp

Criar `coach/transcribe.mjs`:

1. Recebe o áudio binário e grava em um diretório temporário (`mkdtemp`).
2. Converte para WAV 16 kHz mono com `ffmpeg -y -i input -ar 16000 -ac 1 -c:a pcm_s16le output.wav`.
3. Roda `whisper-cli -m "$WHISPER_MODEL" -f output.wav -l en -nt`.
4. Usa o stdout como texto, remove espaços e devolve `{ text }`.
5. Apaga o diretório temporário em `finally`.

Configuração por ambiente:

```env
WHISPER_BIN=/home/.../whisper.cpp/build/bin/whisper-cli
WHISPER_MODEL=/home/.../whisper.cpp/models/ggml-base.en.bin
FFMPEG_BIN=ffmpeg
```

O `/api/health` retorna `dictation: true` somente quando binário e modelo existem. O endpoint responde `503` com instrução quando não está configurado.

**Por quê:** o CLI do whisper.cpp é estável, local e rápido no modelo `base.en` (cerca de 3 s para 11 s de áudio nesta máquina). **Alternativa rejeitada:** faster-whisper/Python — mais dependências e peso para o mesmo resultado.

### Contrato portável para Cloudflare Worker

O cliente chama `VITE_TRANSCRIBE_URL` (padrão `/api/transcribe`) com o áudio no corpo e espera `{ text: string }`. Um Worker futuro pode implementar o mesmo caminho:

```js
const result = await env.AI.run("@cf/openai/whisper-large-v3-turbo", {
  audio: [...new Uint8Array(await request.arrayBuffer())],
})
return Response.json({ ok: true, text: result.text })
```

O cliente não muda; só a URL é configurada no build. CORS e autenticação do Worker ficam para a change de deploy.

**Por quê:** separa o transporte do motor. **Alternativa rejeitada:** acoplar o cliente ao whisper.cpp — obrigaria a reescrever a UI na migração.

### Hook e botão reutilizáveis

`useDictation({ onFinal })` expõe:

```ts
{
  supported: boolean
  starting: boolean
  recording: boolean
  transcribing: boolean
  error: string | null
  toggle: () => void
}
```

`DictationButton` usa `Mic`/`MicOff`, `aria-pressed`, rótulos “Ditar”/“Parar”/“Transcrevendo...” e `title` explicando quando indisponível. O status fica abaixo do textarea; erros usam `role="alert"`. O botão é desabilitado durante `loading`/`pending` do coach/role-play e a gravação é parada no envio.

**Por quê:** mesma experiência nos dois fluxos. **Alternativa rejeitada:** duplicar `MediaRecorder` em cada componente.

### Texto anexado, nunca substituído

Um helper puro `appendDictationText(current, text)` remove espaços sobrando e junta com um espaço quando já há conteúdo. O envio continua manual.

**Por quê:** o aluno pode complementar uma resposta já digitada. **Alternativa rejeitada:** sobrescrever o campo.

### Privacidade e limpeza

O app não guarda áudio em `localStorage`/`sessionStorage` nem no servidor além do arquivo temporário. O README explica que o padrão local não envia áudio a serviços externos e que um Worker futuro, se configurado, envia o áudio ao Cloudflare.

## Risks / Trade-offs

- **Modelo e build ocupam espaço (~142 MB + binário)** → instalação fora do repositório e documentada; não entra no git.
- **CPU sem GPU** → `base.en` mantém a latência baixa; `small.en` fica como opção futura.
- **Permissão de microfone** → mensagem clara, texto preservado e nova tentativa.
- **Codec WebM/Opus** → fallback para OGG; se o navegador não gravar, o botão fica indisponível.
- **Worker futuro** → CORS, autenticação e limites de tamanho precisam ser definidos no deploy; o contrato atual já os comporta.
- **Arquivos temporários** → cleanup em `finally`; falha de limpeza não deve quebrar a resposta.

## Migration Plan

1. Compilar o whisper.cpp e baixar `ggml-base.en.bin` fora do repositório.
2. Configurar `WHISPER_BIN`, `WHISPER_MODEL` e `FFMPEG_BIN` no `.env`.
3. Reiniciar `make coach` e confirmar `dictation: true` em `/api/health`.
4. Para migrar ao Worker, publicar o endpoint com o mesmo contrato e definir `VITE_TRANSCRIBE_URL` no build.
5. Rollback: remover o botão/hook e o endpoint; o app volta aos textareas normais.
