# Tasks

## 1. Motor local de transcrição

- [x] 1.1 Compilar o whisper.cpp e baixar o modelo `base.en` fora do repositório, configurar `WHISPER_BIN`/`WHISPER_MODEL`/`FFMPEG_BIN` no `.env` e validar o CLI com um WAV de amostra
- [x] 1.2 Criar `coach/transcribe.mjs` com conversão via ffmpeg, execução do whisper.cpp, timeout e cleanup de temporários; verificar com um WebM de amostra
- [x] 1.3 Adicionar `POST /api/transcribe` (binário, limite de tamanho, erros) e `dictation` no `/api/health`; verificar com `curl` e com o health antes/depois da configuração

## 2. Cliente e integração

- [x] 2.1 Criar `useDictation` com `getUserMedia`, `MediaRecorder`, envio para `VITE_TRANSCRIBE_URL`, timeout, cleanup e estados; verificar com `npm run build`
- [x] 2.2 Extrair `appendDictationText` e o mapeamento de erros para funções puras e cobrir espaçamento, campo vazio, texto existente e erros de microfone; verificar com `node --test src/lib/useDictation.test.ts`
- [x] 2.3 Criar `DictationButton` e integrar no `CoachPanel`, com status, erro acessível, botão desabilitado durante `loading` e parada no envio; verificar com `npm run build`
- [x] 2.4 Integrar o mesmo controle no `RoleplaySession`, parando a gravação ao enviar e desabilitando durante `pending`; verificar com `npm run build`

## 3. Documentação e verificação

- [x] 3.1 Atualizar `app/README.md` com instalação do whisper.cpp/modelo, variáveis, privacidade, uso no Ungoogled Chromium e exemplo de contrato para o Worker; verificar que os comandos documentados funcionam
- [x] 3.2 Rodar testes de ditado/progresso/trilhas, lint, build estático e build com `VITE_COACH=1`; verificar exit 0, ausência de role-play/`/api` no estático e fallback do botão sem configuração
- [x] 3.3 Verificar manualmente no Ungoogled Chromium: gravar no Coach de fala e no role-play, anexar a texto existente, parar, negar permissão e confirmar que o envio continua manual

## Workflow follow-up

- Arquivar a change após a revisão e sincronizar a nova spec `speech-dictation`.
- Validar as specs e conferir a árvore limpa.
