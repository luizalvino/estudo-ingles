# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Coach local (opcional)

O coach de fala usa o OpenCode Go através de um proxy local. A chave fica no `.env` do repositório e nunca entra no bundle do browser.

1. Copie `.env.example` para `.env` e preencha `OPENCODE_API_KEY` (OpenCode Console → Account → Personal API keys).
2. Na raiz do repositório, rode `make coach`.
3. Abra `http://127.0.0.1:8790/estudo-ingles/` e use **Coach de fala** nas aulas práticas que têm o bloco "Fale em voz alta".

Variáveis: `COACH_PORT` (padrão 8790, mude se estiver ocupada) e `OPENCODE_MODEL` (padrão `deepseek-v4.1-flash`). O coach é one-shot, não grava respostas e não substitui o drill; se o servidor não estiver rodando, o app continua funcionando sem o botão.

O feedback também mostra um **nível estimado da resposta** (A1–C2), com uma justificativa curta. É uma estimativa daquele texto, não uma avaliação oficial de proficiência; respostas curtas têm menos precisão.

## Role-play (fase 2)

Com o mesmo `make coach`, o catálogo mostra a entrada **Role-play** (só quando o servidor local responde).

- Escolha um dos 4 cenários curados: entrevista, reunião, problema com atendimento ou small talk.
- A conversa tem **6 turnos** seus, em texto; o coach responde em personagem e **não corrige no meio**.
- No fim, aparece o **debrief**: impressão geral, até 3 correções com explicação em português, versões C1 e um foco para a próxima sessão.
- O debrief também mostra um **nível estimado da sessão** (A1–C2) com justificativa curta; é uma estimativa, não uma avaliação oficial de proficiência.
- O transcript fica só na memória da página. Recarregar ou sair apaga a sessão e volta para a escolha de cenário; nada é gravado.
- O role-play também precisa de `OPENCODE_API_KEY`; sem a chave, a tela mostra como configurar. O build estático (`make build`) não inclui a entrada nem chama o servidor.

## Foco atual

No fim do role-play, o debrief sugere um **próximo foco**. Você pode salvá-lo explicitamente com **“Salvar como foco atual”**.

- Só o texto do foco, o cenário de origem e a data são salvos, na chave `estudo-ingles:focus:v1`.
- O transcript, o resumo, as correções e os rewrites continuam apenas na memória da página.
- O catálogo mostra um cartão **“Foco atual”** com **“Praticar com foco”** e **“Limpar foco”**.
- “Praticar com foco” abre o mesmo cenário de role-play; a persona usa o foco para criar oportunidades de prática, sem corrigir no meio da conversa.
- Para remover, use o botão do cartão ou apague a chave no DevTools → Application → Local Storage.

## Ditado por voz

O botão **Ditar** aparece no **Coach de fala** e no **role-play** quando o servidor local tem transcrição configurada. Ele funciona no Ungoogled Chromium/Chromium: o navegador grava com `MediaRecorder` e envia o áudio para `POST /api/transcribe`. Não usa a Web Speech API nem o serviço de fala do Google.

### Configuração local (whisper.cpp)

O áudio é convertido com `ffmpeg` e transcrito localmente pelo whisper.cpp:

```bash
git clone --depth 1 https://github.com/ggml-org/whisper.cpp ~/.local/share/whisper.cpp
cd ~/.local/share/whisper.cpp
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j"$(nproc)"
bash ./models/download-ggml-model.sh base.en
```

No `.env` da raiz:

```env
WHISPER_BIN=/home/SEU_USUARIO/.local/share/whisper.cpp/build/bin/whisper-cli
WHISPER_MODEL=/home/SEU_USUARIO/.local/share/whisper.cpp/models/ggml-base.en.bin
FFMPEG_BIN=ffmpeg
```

Reinicie `make coach`. O `/api/health` deve mostrar `"dictation": true`. Se o binário ou o modelo não existirem, o botão fica desabilitado e a digitação continua normal.

**Privacidade:** o áudio vai apenas para o servidor local, é convertido em um arquivo temporário e apagado depois da transcrição. O app não grava áudio no navegador nem no storage. Se `VITE_TRANSCRIBE_URL` apontar para um Worker, o áudio passa a ir para esse endpoint.

### Caminho para Cloudflare Worker

O contrato é o mesmo: `POST /api/transcribe` com o áudio no corpo e resposta `{ "text": "..." }`. Um Worker pode usar Workers AI:

```js
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== "/api/transcribe") {
      return new Response("Not found", { status: 404 })
    }
    const audio = [...new Uint8Array(await request.arrayBuffer())]
    const result = await env.AI.run("@cf/openai/whisper-large-v3-turbo", {
      audio,
    })
    return Response.json({ ok: true, text: result.text })
  },
}
```

Para usar o Worker no app, gere o build com `VITE_TRANSCRIBE_URL=https://SEU_WORKER.workers.dev/api/transcribe`. CORS e autenticação devem ser definidos no deploy do Worker.

## Progresso local

O catálogo e as aulas lembram, apenas neste navegador:

- a última aula aberta (cartão **Continuar**);
- quais aulas foram visitadas e quais você marcou como concluídas;
- o resultado do último drill de cada aula prática;
- a última resposta e a correção de cada exercício corrigível, incluindo o valor digitado ou a opção escolhida;
- o estado dos exercícios de “Ver resposta”: se já foram revelados e se estão abertos ou ocultos.

Os dados ficam no `localStorage` com a chave `estudo-ingles:progress:v1`. Nada é enviado ao servidor, e as respostas do coach continuam sem persistência. Ocultar uma resposta não apaga o progresso: ela volta oculta na próxima visita. Para zerar o progresso, abra o DevTools → Application → Local Storage e remova essa chave, ou limpe os dados do site. O progresso não sincroniza entre navegadores ou dispositivos.
