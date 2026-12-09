# Proposal

## Why

O coach e o role-play pedem que o aluno escreva o que diria em voz alta. Digitar quebra o fluxo da prática falada. A Web Speech API resolveria isso no Chrome comum, mas não é confiável no Ungoogled Chromium, que remove o serviço de fala do Google. A solução precisa funcionar nesse navegador hoje e, depois, poder rodar em um Cloudflare Worker.

## What Changes

- Um botão de **microfone** aparece nos campos de resposta do **Coach de fala** e do **role-play** quando o servidor informa que a transcrição está disponível.
- O navegador grava áudio com `MediaRecorder` e envia para **`POST /api/transcribe`**; o texto volta e é **anexado ao campo**, preservando o que já foi digitado.
- O ditado **não envia a resposta automaticamente**: o aluno revisa e clica em “Pedir feedback” ou “Enviar”.
- No ambiente local, o endpoint usa **`ffmpeg` + whisper.cpp** com o modelo `base.en`; o áudio não sai da máquina.
- O endpoint é um contrato estável: no futuro, o mesmo `POST /api/transcribe` pode ser servido por um **Cloudflare Worker** com Workers AI Whisper, sem mudar o cliente.
- A URL do endpoint é configurável (`VITE_TRANSCRIBE_URL`, padrão `/api/transcribe`) para permitir o Worker depois.
- O `/api/health` informa se o ditado está configurado; sem isso, o botão fica desabilitado com explicação e a digitação continua normal.
- Erros de permissão, microfone ausente, áudio vazio, timeout ou falha do whisper aparecem como mensagem curta; o texto existente é preservado.
- O app **não grava áudio**; arquivos temporários do servidor são apagados após a transcrição.
- Fora do escopo: deploy do Worker nesta change, streaming em tempo real, pontuação de pronúncia e reconhecimento em português.

## Capabilities

### New Capabilities

- `speech-dictation`: ditado por voz nos campos de fala do coach e do role-play, com gravação no navegador, transcrição local configurável, anexação de texto, fallback e contrato portável para Worker.

### Modified Capabilities

Nenhuma.

## Impact

- **Cliente:** novo hook de gravação/transcrição e botão reutilizável; `CoachPanel.tsx` e `RoleplaySession.tsx` ganham o controle, status e tratamento de erro; `CoachHealth` ganha `dictation`.
- **Servidor local:** novo módulo de transcrição, endpoint `/api/transcribe`, leitura de áudio binário e health atualizado; dependência externa `whisper.cpp` + modelo `base.en` (fora do repositório).
- **Specs:** nova capability `speech-dictation`.
- **Testes:** unidade para anexar texto e mapear erros; teste do endpoint com um WebM/WAV de amostra; E2E do fallback sem configuração; verificação manual no Ungoogled Chromium.
- **Documentação:** `app/README.md` explica instalação do whisper.cpp/modelo, variáveis, privacidade e o caminho para o Worker.
- **Sem mudanças:** prompts do coach, conteúdo, progresso local e lógica do role-play.
