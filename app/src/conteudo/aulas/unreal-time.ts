import { lessonContents, type LessonContent } from "../conteudo.ts"

const unrealTime: LessonContent = {
  id: "unreal-time",
  title: "Unreal Time",
  description: "Hipóteses, arrependimentos e pedidos educados: wish, it's time e as if",
  intro:
    "Unreal time é a gramática das hipóteses, dos arrependimentos e dos pedidos educados — o que mais sinaliza C1 na fala. Conteúdo baseado na Unit 13 (Unreal time) do livro Destination C1–C2.",
  sections: [
    {
      id: "polite-past",
      title: "1. Pedidos educados com passado",
      body: [
        "Às vezes usamos past simple, past continuous ou past perfect para soar mais educado ao pedir, perguntar ou oferecer. O passado cria distância e suaviza o pedido.",
        "É comum em atendimento, reuniões e e-mails: I was wondering..., Did you want..., Were you planning...?",
      ],
      examples: [
        {
          en: "How much money did you want to spend, madam?",
          pt: "Quanto dinheiro a senhora queria gastar?",
          note: "Did you want: pedido educado no atendimento.",
        },
        {
          en: "I was wondering whether you might be able to give me some advice.",
          pt: "Eu queria saber se você poderia me dar um conselho.",
          note: "Was wondering + might: distância e hesitação educada.",
        },
        {
          en: "Were you planning to park there for long?",
          pt: "Você pretendia estacionar aí por muito tempo?",
          note: "Past continuous suaviza a pergunta.",
        },
      ],
      exercises: [
        {
          prompt: "Torne educado: How much money ___ (you/want) to spend, madam?",
          answer: "did you want",
          explanation: "Past simple cria distância e suaviza o pedido.",
        },
        {
          prompt: "Complete: I ___ (wonder) whether you might be able to give me some advice.",
          answer: "was wondering",
          explanation: "I was wondering é a fórmula clássica de pedido educado.",
        },
      ],
    },
    {
      id: "its-time",
      title: "2. It's (high/about) time",
      body: [
        "It's (high/about) time sugere que algo deveria ser feito agora ou imediatamente. Depois da expressão, usamos past simple ou past continuous: It's time I went home / It's time I was going home.",
        "Também é possível usar o infinitivo completo: It's time to think about getting a loan. Depois de high/about time, não usamos o infinitivo.",
      ],
      examples: [
        {
          en: "It's high time you stopped smoking. It's a disgusting habit!",
          pt: "Já era hora de você parar de fumar. É um hábito nojento!",
          note: "High time + past simple (stopped).",
        },
        {
          en: "It's time to think about getting a loan.",
          pt: "É hora de pensar em conseguir um empréstimo.",
          note: "Infinitivo completo depois de it's time.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: It's high time you ___ (stop) smoking.",
          answer: "stopped",
          explanation: "High time + past simple.",
        },
        {
          prompt: "Complete: It's time ___ (think) about getting a loan.",
          answer: "to think",
          explanation: "It's time + infinitivo completo.",
        },
      ],
    },
    {
      id: "would-rather",
      title: "3. Would rather e would sooner",
      body: [
        "Would rather/sooner + infinitivo sem to quando o sujeito é o mesmo: She'd rather not borrow any money.",
        "Com sujeito diferente, usamos past simple ou past continuous: Jan would rather we bought a house than carried on renting. Para preferência sobre o passado: We'd rather you hadn't lent him the money.",
        "Would prefer + infinitivo completo é uma alternativa: She'd prefer not to borrow any money.",
      ],
      examples: [
        {
          en: "She'd rather not borrow any money from you.",
          pt: "Ela preferiria não pegar dinheiro emprestado com você.",
          note: "Mesmo sujeito → infinitivo sem to.",
        },
        {
          en: "Jan would rather we bought a house than carried on renting.",
          pt: "A Jan preferiria que comprássemos uma casa em vez de continuar alugando.",
          note: "Sujeitos diferentes → past simple.",
        },
        {
          en: "We'd rather you hadn't lent him the money.",
          pt: "Nós preferiríamos que você não tivesse emprestado o dinheiro a ele.",
          note: "Preferência sobre o passado → past perfect.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: She'd rather not ___ (borrow) any money from you.",
          answer: "borrow",
          explanation: "Mesmo sujeito → infinitivo sem to.",
        },
        {
          prompt: "Complete: Jan would rather we ___ (buy) a house than carried on renting.",
          answer: "bought",
          explanation: "Sujeitos diferentes → past simple.",
        },
      ],
    },
    {
      id: "wish-if-only",
      title: "4. Wish e if only: presente e passado",
      body: [
        "Wish/if only sobre o presente, o futuro ou uma situação geral: past simple ou past continuous. I wish I was/were rich. If only I was earning a reasonable salary.",
        "Wish/if only sobre o passado (arrependimento): past perfect. If only I'd bought a lottery ticket this morning. Carla wished she'd been keeping a closer eye on her investments.",
        "Was e were são aceitos; were é mais formal e obrigatório em If I were you.",
      ],
      examples: [
        {
          en: "Do you wish you had a bigger house?",
          pt: "Você deseja ter uma casa maior?",
          note: "Desejo sobre o presente → past simple (had).",
        },
        {
          en: "If only I'd bought a lottery ticket this morning.",
          pt: "Se eu tivesse comprado um bilhete de loteria hoje de manhã.",
          note: "Arrependimento passado → past perfect (I'd bought).",
        },
      ],
      exercises: [
        {
          prompt: "Complete: I wish I ___ (have) a bigger house.",
          answer: "had",
          explanation: "Desejo sobre o presente → past simple.",
        },
        {
          prompt: "Complete: If only I ___ (buy) a lottery ticket this morning.",
          answer: "had bought",
          explanation: "Arrependimento passado → past perfect.",
        },
      ],
    },
    {
      id: "wish-other",
      title: "5. Outras estruturas com wish",
      body: [
        "Wish/if only + would: crítica ou desejo de mudança (I wish they would offer me a pay rise). Não usamos would quando o sujeito de wish é o mesmo do would.",
        "Wish/if only + could: habilidade ou permissão (I wish I could find a job that pays well). Could + infinitivo perfeito: habilidade/permissão no passado (I wish I could have got a mortgage).",
        "Wish + infinitivo completo é muito formal (I wish to speak to the bank manager). Wish + substantivo deseja sorte/felicidade (I wish him every success). Para futuro real e possível, usamos hope, não wish.",
      ],
      examples: [
        {
          en: "I wish they would offer me a pay rise.",
          pt: "Eu queria que eles me oferecessem um aumento.",
          note: "Wish + would: mudança desejada.",
        },
        {
          en: "I wish I could find a job that pays well.",
          pt: "Eu queria conseguir encontrar um emprego que pague bem.",
          note: "Wish + could: habilidade.",
        },
        {
          en: "I wish to speak to the bank manager.",
          pt: "Eu desejo falar com o gerente do banco.",
          note: "Wish + infinitivo: formal.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: I wish I ___ (can) find a job that pays well.",
          answer: "could",
          explanation: "Wish + could para habilidade.",
        },
        {
          prompt: "Complete: I wish they ___ (would) offer me a pay rise.",
          answer: "would",
          explanation: "Wish + would para mudança desejada.",
        },
      ],
    },
    {
      id: "as-if",
      title: "6. As if, as though e hipóteses",
      body: [
        "As if/as though + past tense descreve uma comparação irreal ou hipotética: She acts as if she was/were a millionaire.",
        "Para uma comparação possível, usamos presente/present perfect: She looks as if she's really wealthy. Para o passado, usamos passado dos dois lados: She looked as if she was really wealthy.",
        "Imagine, what if, suppose e supposing introduzem hipóteses: Supposing you were given ten million euros, what would you spend it on?",
      ],
      examples: [
        {
          en: "She acts as if she was a millionaire.",
          pt: "Ela age como se fosse milionária.",
          note: "Comparação irreal → past tense.",
        },
        {
          en: "Tony looks as if someone had just handed him a million euros.",
          pt: "O Tony parece que alguém acabou de lhe entregar um milhão de euros.",
          note: "Comparação irreal sobre o passado → past perfect.",
        },
        {
          en: "Supposing you were given ten million euros, what would you spend it on?",
          pt: "Supondo que você recebesse dez milhões de euros, no que gastaria?",
          note: "Supposing + passado para hipótese improvável.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: She acts as if she ___ (be) a millionaire.",
          answer: "was/were",
          explanation: "Comparação irreal → past simple; was/were aceitos.",
        },
        {
          prompt: "Complete: Tony looks as if someone ___ (just/hand) him a million euros.",
          answer: "had just handed",
          explanation: "Comparação irreal sobre o passado → past perfect.",
        },
      ],
    },
    {
      id: "treino-rapido",
      title: "7. Treino rápido",
      body: [
        "Questões curtas para fixar hipóteses, arrependimentos e pedidos educados. O modo drill usa exatamente estas questões.",
      ],
      exercises: [
        {
          prompt: "Complete: I wish I ___ (have) more free time.",
          answer: "had",
          explanation: "Desejo sobre o presente → past simple.",
          acceptedAnswers: ["had"],
        },
        {
          prompt: "Complete: If only I ___ (not/leave) the map at home.",
          answer: "hadn't left",
          explanation: "Arrependimento passado → past perfect.",
          acceptedAnswers: ["hadn't left", "had not left"],
        },
        {
          prompt: "Complete: It's high time you ___ (start) looking for a job.",
          answer: "started",
          explanation: "High time + past simple.",
          acceptedAnswers: ["started"],
        },
        {
          prompt: "Complete: She'd rather not ___ (borrow) money from you.",
          answer: "borrow",
          explanation: "Mesmo sujeito → infinitivo sem to.",
          acceptedAnswers: ["borrow"],
        },
        {
          prompt: "I wish I ___ rich.",
          answer: "were",
          explanation: "Desejo presente com be → were (was também aceito).",
          options: ["were", "am", "have been", "will be"],
          correctIndex: 0,
        },
        {
          prompt: "It's time ___ about getting a loan.",
          answer: "to think",
          explanation: "It's time + infinitivo completo.",
          options: ["thinking", "thought", "to think", "think"],
          correctIndex: 2,
        },
        {
          prompt: "She acts as if she ___ a millionaire.",
          answer: "was/were",
          explanation: "Comparação irreal → past simple.",
          options: ["is", "has been", "will be", "was/were"],
          correctIndex: 3,
        },
        {
          prompt: "Tony looks as if someone ___ him a million euros.",
          answer: "had just handed",
          explanation: "Comparação irreal sobre o passado → past perfect.",
          options: ["has just handed", "had just handed", "just handed", "would just hand"],
          correctIndex: 1,
        },
      ],
    },
  ],
}

lessonContents[unrealTime.id] = unrealTime
