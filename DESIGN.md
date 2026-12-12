# Design System: Estudo de Inglês — Plano de Estudo C1

**Project ID:** `projects/1643792391817505778` (cópia migrada, canônica)
**Título no Stitch:** MIGRATED COPY of Estudo de Inglês — Catálogo
**Status:** RASCUNHO v0.1 (fase 1) — gerado pela skill `design-md` a partir das telas
do projeto migrado e conferido contra `app/src/index.css`; auditoria de regras
premium/anti-padrões pela skill `taste-design`. Divergências registradas como
**D1–D7** na seção 10 (D1 já decidida; implementação nas fases 2–3). Nada aqui
foi aplicado ao código ainda.

**Fontes Stitch utilizadas (telas):**

| Tela | ID do nó | Tema |
|---|---|---|
| Estudo de Inglês — Editorial Split Hero | `node_5348058338396463390` | Light |
| Estudo de Inglês — Editorial Split Hero | `node_d2de77802b7448c5ba37ff926e51c192` | Dark |
| Estudo de Inglês — Plano de Estudo C1 | `node_2443947628755877562` | Light |
| Estudo de Inglês — Ritmo de Revista | `node_609160057841818298` | Light |
| Estudo de Inglês — Dashboard Compacto | `node_7f1bdf7a9aa0433d9147da595bc2d471` / `(Light)` `node_15394601873472521746` | Dark/Light |

Instâncias de design system no projeto: `Design System` (dark) e
`Lexicon Light — Design System`. O `designTheme` do projeto está vazio (sem
`designMd` no Stitch) — este arquivo é a primeira especificação do sistema.

## 1. Visual Theme & Atmosphere

Interface editorial de planejamento de estudos, em ritmo de revista: calma,
organizada e confiante — uma mesa de estudo bem iluminada, não um cockpit.
Densidade **Daily App Balanced** (taste 4–5): conteúdo confortável para leitura
longa, sem ruído. Variância **asimétrica moderada** (taste ~6): hero de tela
dividida desalinhada, nunca hero centralizado. Motion **contido** (taste ~3–4):
transições curtas de cor/opacidade e revelações discretas; nenhum loop decorativo.

O centro da composição é a linha do tempo das trilhas: nós preenchidos até o
último ponto concluído, linha na cor do acento da trilha. A página lê como um
plano — esquerda/direita com hierarquia clara, whitespace generoso entre seções,
um único CTA primário por contexto.

## 2. Color Palette & Roles

### Tema claro (Lexicon Light) — confere com as telas Light do Stitch e com `:root` no código

- **Pale Sage Canvas** (#f5f7f6) — superfície de fundo da página.
- **Pure Paper White** (#ffffff) — cards, popovers e superfícies elevadas (`surface-container-low/lowest`).
- **Deep Teal Ink** (#0f1c1a) — texto principal (`on-surface`).
- **Muted Sage Surface** (#edf1ef) — superfícies secundárias, mutes e sidebar.
- **Slate Sage Muted Ink** (#3e4947) — texto secundário (`on-surface-variant`).
- **Deep Lagoon Teal** (#005c55) — cor primária: ações, anéis de foco, acento da trilha Base sólida.
- **Burnt Ochre** (#904d00) — cor secundária; acento da trilha Precisão C1. Container quente **Soft Peach** (#ffe0c2).
- **Deep Plum** (#7510c5) — acento terciário; acento da trilha Conversação. Fundo **Pale Lilac** (#f2e2ff).
- **Whisper Border** (#bdc9c6) — bordas de 1px e inputs (`surface-container-high` #e3e9e6 em divisões internas).
- **Brick Error** (#ba1a1a) — estados de erro (`on-error-container` #93000a).

Acentos por trilha no tema claro são exatamente primário/secundário/terciário
acima: verde-azulado profundo, ocre queimado e ameixa profunda. Fundo do
cartão de role-play: lilás pálido translúcido sobre o canvas.

### Tema escuro — papéis do Stitch; hex do código em `oklch` (ver **D2**)

- **Abyss Slate Canvas** (#0a0e16) — fundo (`surface-container-lowest`).
- **Charcoal Panel** (#181c24) — cards (`surface-container-low`); elevado **#262a33** (`surface-container-high`).
- **Moonlit Ink** (#dfe2ee) — texto principal (`on-surface`).
- **Hushed Blue-Grey** (#bcc9cd) — texto secundário (`on-surface-variant`).
- **Electric Cyan** (#4cd7f6) — primário no dark (`primary-fixed-dim`); no código, acento sky-400/500.
- **Warm Amber** (#ffb95f / #ee9800) — secundário; no código, acento amber-400/500.
- **Mint Success** (#4edea3 / #1bbd85) — terciário; no código, acento emerald-400/500.
- **Soft Coral Error** (#ffb4ab, container #93000a) — erros sobre fundo escuro.
- **Slate Hairline** (#31353e) — bordas de 1px.

No dark, os acentos das trilhas derivam das famílias sky/amber/emerald do
Tailwind — papéis equivalentes aos hex do Stitch, valores diferentes (**D2**).

## 3. Typography Rules

- **Intencão declarada no código:** Plus Jakarta Sans (400–700) como sans de interface,
  Instrument Serif (incl. itálico) para realces editoriais/display e JetBrains
  Mono (400/500) para números e metadados. Base de leitura ampliada:
  `font-size: 20px` no elemento raiz, letter-spacing −0.01em.
- **Hierarquia por peso e cor**, não por tamanho agressivo; títulos display
  com tracking apertado, corpo com entrelinha relaxada (~65 caracteres/linha).
- **Banned:** Inter (taste-design) e serifs genéricas como Georgia/Times como
  fonte de display — Instrument Serif é a serif permitida, só em contexto
  editorial, nunca como fonte de UI densa.

> **D1 — tipografia canônica (decidida em 2026-12-10, sans trocada em 2026-12-12):** Plus Jakarta Sans +
> Instrument Serif + JetBrains Mono são as fontes oficiais do sistema.
> O alinhamento já foi implementado: o DS Lexicon Light e o DS dark foram
> atualizados, as fontes aplicadas às 14 telas (Inter zerado) e o `@theme`
> do código foi corrigido na fase 3 — o CSS compilado agora resolve Plus Jakarta Sans
> via `--default-font-family`. Inter está banida (ver seção 8).

## 4. Component Stylings

- **Buttons:** cantos levemente arredondados (`rounded-md` ≈ 0.6rem), altura
  36px (padrão) / 32px (sm) / 40px (lg), fill teal profundo para primário,
  ocre para secundário, contorno fino sobre fundo para outline. Transição só
  de cor; foco visível com anel teal de 2px + offset. Cursor `pointer` em
  controles habilitados. Sem glow externo.
- **Cards/Containers:** cantos levemente arredondados (`rounded-lg` ≈ 0.7rem;
  containers maiores `rounded-xl`), fundo branco puro, borda fina #bdc9c6.
  O primitivo base é plano (`shadow-none`); elevação aparece só como
  **sombra sussurrada** (`shadow-sm`: sombra difusa curta em tom de tinta)
  em containers que precisam de hierarquia — nunca sombras coloridas/neon.
- **Timeline das trilhas:** nós circulares (pill) sobre uma linha contínua na
  cor do acento. Concluído = nó sólido; atual = nó vazado com anel de fundo e
  um único halo suave **na mesma cor do acento** (exceção permitida, ver
  anti-padrões); pendente = contorno discreto. A linha preenche até o último
  nó concluído.
- **Chips/badges:** totalmente arredondados (pill), fundos matizados na cor
  do acento com texto na cor profunda correspondente.
- **Inputs/Forms:** fundo branco, borda fina #bdc9c6, cantos levemente
  arredondados, foco com anel teal. Rádio customizado segue o mesmo espírito.
- **Progresso:** barras finas na cor do acento sobre trilho mudo; contadores
  com animação discreta de contagem.

## 5. Layout Principles

- Contêiner de catálogo contido (~1120px no Stitch; `max-w-5xl` no Shell) e
  coluna de leitura mais estreita (`max-w-3xl`) para aulas. Texto corrido
  limitado a ~4xl no Stitch.
- **Hero dividido e assimétrico** (Editorial Split Hero): jamais hero
  centralizado. Um CTA primário por contexto; sem texto de preenchimento
  ("role para explorar" e afins são banidos).
- Sem elementos sobrepostos: cada bloco ocupa sua zona limpa; grid sobre
  matemática de flex percentual.
- Rhythm vertical de revista: seções separadas por respiros amplos que
  encolhem proporcionalmente no mobile; nenhuma linha de 3 cards iguais como
  recurso genérico — as trilhas são seções empilhadas com timeline própria.
- Raio base do sistema: **0.7rem** no claro (`--radius`), consistente entre
  botões, cards e inputs (**D5**: `@theme`/dark declaram 0.625rem).

## 6. Motion & Interaction

Motion contido e funcional: transições curtas de cor/opacidade/transform,
revelações suaves de entrada no catálogo e animação de contagem no progresso.
Estados ativos com feedback tátil sutil (opacidade/translação mínima), sem
loops decorativos infinitos. Sombras animadas e glows animados são proibidos.
Novos prompts ao Stitch devem pedir motion restrito, transform/opacity only.

## 7. Responsive Rules

- **Mobile-first (<768px):** tudo em coluna única; timeline das trilhas vira
  **vertical** (nunca scroll horizontal — falha crítica).
- Alvos de toque mínimos de ~44px nos controles primários mobile.
- Escala tipográfica por breakpoint; corpo nunca abaixo de 1rem (a base atual
  é 1.25rem/20px).
- Respiros verticais reduzidos proporcionalmente via espaçamentos fluidos.

## 8. Anti-Patterns (Banned)

- Sem estética neon roxa/azul: sem glows, halos coloridos ou gradientes
  chamativos. Exceções únicas e registradas: o halo suave do nó atual da
  timeline (mesma cor do acento) e o gradiente estático na palavra “C1”.
- Sem bordas brilhantes animadas, shimmers decorativos ou spotlight cards.
- Sem Inter; sem serif genérica; sem preto puro (#000000) como superfície
  (no código, #000000 aparece só como cor de sombra no dark).
- Sem emojis na interface; sem cursor customizado; sem elementos sobrepostos.
- Sem dados fabricados: métricas, percentuais e números de exemplo devem vir
  do conteúdo real (progresso do aluno) ou rótulos claros de placeholder.
- Sem nomes genéricos (“John Doe”, “Acme”) e sem números redondos falsos em
  conteúdo de exemplo — textos de aula usam frases reais de inglês.
- Sem texto de enchimento (“role para explorar”, setas quicando) e sem
  clichês de copy (“eleve”, “perfeito”, “de próxima geração”).
- Uma paleta por tema, sem alternar quente/frio entre telas; máximo um
  acento saturado por contexto (os três acentos de trilha são sistema, não
  decoração livre).

## 9. Cobertura atual das telas

O projeto migrado continha inicialmente **somente o catálogo** (8 telas:
3 composições × light/dark + Ritmo de Revista light) e 2 instâncias de design
system. Na fase 2 (2026-12-11, skills `enhance-prompt` + `generate-design`
via MCP v2) foram geradas as telas que faltavam, em desktop/light:

- Aula (teoria) — `node_16827771885225557564`
- Aula prática com exercícios + painel do Coach de fala — `node_12440647214636632763`
- Treino rápido cronometrado — `node_16087949493132094425`
- Prática de fala (seleção de cenários + card Foco atual) — `node_6963566293664833312`
- Sessão de role-play (transcrição, banner de foco, ditado gravando) — `node_4569959100648259013`
- Debrief (nível estimado, correções, próximo foco) — `node_4870325224951848085`

HTMLs salvos em `.stitch/designs/` e inventário em `.stitch/metadata.json`.
Na sequência foram geradas as variantes das 6 telas — mobile (390px) e dark
(desktop), 12 telas com HTMLs `-mobile`/`-dark` em `.stitch/designs/`.
Em 2026-12-11 foram geradas também as telas de estado (galerias do Coach e
do role-play/debrief, resultado do treino rápido, catálogo em progresso zero)
e a variante mobile do catálogo (390px). A comparação visual Stitch × app
(3 pares a 1280×1024 light, PNGs em `.stitch/designs/cmp-*.png`) confirmou o
alinhamento de tokens e gerou dois ajustes de hierarquia no código: botão
primário preenchido só na unidade em andamento (cards de unidade e cenários
de role-play usam outline) e acento em Instrument Serif itálica no texto do
foco salvo (o “C1” do hero ficou na sans com gradiente: a serif itálica
confunde o “C” com “Cl” e prejudica a leitura). Ainda faltam apenas as combinações mobile+dark.

## 10. Divergências Stitch × código (decisões antes do congelamento)

- **D1 Tipografia:** RESOLVIDA em 2026-12-11 — DS Lexicon Light e DS dark
  atualizados para Plus Jakarta Sans/Instrument Serif/JetBrains Mono (sans trocada
  no Stitch em 2026-12-12 — Rajdhani → Plus Jakarta Sans — e aplicada ao código);
  fontes aplicadas
  às 14 telas do projeto (Inter zerado, verificado no HTML); código corrigido
  na fase 3 (`@theme` referencia as variáveis do `:root`; overrides system do
  dark removidos; smoke visual confirma Plus Jakarta Sans no app).
- **D2 Dark:** papéis idênticos, valores diferentes — Stitch usa hex nomeados
  (#0a0e16, #181c24, #4cd7f6…); o código usa `oklch` próprios e acentos
  Tailwind sky/amber/emerald no dark.
- **D3 Cobertura:** PARCIAL — telas principais, variantes mobile/dark, telas
  de estado e mobile do catálogo existem no Stitch e a comparação visual PNG
  × app foi feita em 2026-12-11; faltam apenas as combinações mobile+dark.
- **D4 Design system no Stitch:** `designTheme` vazio; este `DESIGN.md` é a
  primeira especificação (candidato a upload futuro via `upload_design_md`).
- **D5 Raio:** RESOLVIDA na fase 3 — dark normalizado para 0.7rem, igual ao claro.
- **D6 Acento plum:** #7510c5 é saturado para os padrões do `taste-design`
  (máx. 1 acento, saturação <80%); manter apenas no papel de acento da trilha
  Conversação e em fundos matizados, nunca como glow/gradiente.
- **D7 Largura:** RESOLVIDA na fase 3 — Shell `wide` agora usa
  `max-w-[1120px]`, como no Stitch.
