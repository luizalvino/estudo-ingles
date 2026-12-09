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

## Role-play (fase 2)

Com o mesmo `make coach`, o catálogo mostra a entrada **Role-play** (só quando o servidor local responde).

- Escolha um dos 4 cenários curados: entrevista, reunião, problema com atendimento ou small talk.
- A conversa tem **6 turnos** seus, em texto; o coach responde em personagem e **não corrige no meio**.
- No fim, aparece o **debrief**: impressão geral, até 3 correções com explicação em português, versões C1 e um foco para a próxima sessão.
- O transcript fica só na memória da página. Recarregar ou sair apaga a sessão e volta para a escolha de cenário; nada é gravado.
- O role-play também precisa de `OPENCODE_API_KEY`; sem a chave, a tela mostra como configurar. O build estático (`make build`) não inclui a entrada nem chama o servidor.

## Progresso local

O catálogo e as aulas lembram, apenas neste navegador:

- a última aula aberta (cartão **Continuar**);
- quais aulas foram visitadas e quais você marcou como concluídas;
- o resultado do último drill de cada aula prática;
- a última resposta e a correção de cada exercício corrigível, incluindo o valor digitado ou a opção escolhida;
- o estado dos exercícios de “Ver resposta”: se já foram revelados e se estão abertos ou ocultos.

Os dados ficam no `localStorage` com a chave `estudo-ingles:progress:v1`. Nada é enviado ao servidor, e as respostas do coach continuam sem persistência. Ocultar uma resposta não apaga o progresso: ela volta oculta na próxima visita. Para zerar o progresso, abra o DevTools → Application → Local Storage e remova essa chave, ou limpe os dados do site. O progresso não sincroniza entre navegadores ou dispositivos.
