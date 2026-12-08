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
