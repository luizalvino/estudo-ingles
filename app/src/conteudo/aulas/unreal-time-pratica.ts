import { lessonContents, type LessonContent } from "../conteudo.ts"

const unrealTimePractice: LessonContent = {
  id: "unreal-time-pratica",
  title: "Unreal Time na prática",
  description: "Aquecimento, quiz e bloco de fala para treinar hipóteses e polidez",
  intro:
    "Treino de unreal time com correção imediata e bloco de fala: aquecimento, quiz e prompts para dizer em voz alta. Conteúdo baseado na Unit 13 (Unreal time) do livro Destination C1–C2.",
  sections: [
    {
      id: "aquecimento",
      title: "1. Aquecimento",
      body: [
        "Digite a resposta e clique em Verificar (ou aperte Enter). Vale maiúscula ou minúscula, com ou sem ponto final — o que conta é a estrutura.",
      ],
      exercises: [
        {
          prompt: "Complete: I ___ (wonder) whether you might be able to give me some advice.",
          answer: "was wondering",
          explanation: "I was wondering é a fórmula de pedido educado.",
          acceptedAnswers: ["was wondering"],
        },
        {
          prompt: "Complete: It's high time you ___ (stop) smoking.",
          answer: "stopped",
          explanation: "High time + past simple.",
          acceptedAnswers: ["stopped"],
        },
        {
          prompt: "Complete: Jan would rather we ___ (buy) a house than carried on renting.",
          answer: "bought",
          explanation: "Sujeitos diferentes → past simple depois de would rather.",
          acceptedAnswers: ["bought"],
        },
        {
          prompt: "Complete: I wish I ___ (have) a bigger house.",
          answer: "had",
          explanation: "Desejo sobre o presente → past simple.",
          acceptedAnswers: ["had"],
        },
        {
          prompt: "Complete: If only I ___ (buy) a lottery ticket this morning.",
          answer: "had bought",
          explanation: "Arrependimento passado → past perfect.",
          acceptedAnswers: ["had bought"],
        },
        {
          prompt: "Complete: She acts as if she ___ (be) a millionaire.",
          answer: "was",
          explanation: "Comparação irreal → past simple; was e were são aceitos.",
          acceptedAnswers: ["was", "were"],
        },
      ],
    },
    {
      id: "quiz",
      title: "2. Quiz — escolha a opção",
      body: [
        "Clique na opção correta. Itens de pedidos educados, it's time, would rather, wish/if only e as if/as though.",
      ],
      exercises: [
        {
          prompt: "Para soar mais educado: How much money ___ to spend, madam?",
          answer: "did you want",
          explanation: "Past simple cria distância e suaviza o pedido.",
          options: ["did you want", "do you want", "will you want", "are you wanting"],
          correctIndex: 0,
        },
        {
          prompt: "It's about time the government ___ listening to the views of ordinary people.",
          answer: "started",
          explanation: "It's about time + past simple.",
          options: ["starts", "started", "has started", "start"],
          correctIndex: 1,
        },
        {
          prompt: "It's time ___ about getting a loan.",
          answer: "to think",
          explanation: "It's time + infinitivo completo.",
          options: ["thinking", "thought", "to think", "think"],
          correctIndex: 2,
        },
        {
          prompt: "She'd rather not ___ any money from you.",
          answer: "borrow",
          explanation: "Mesmo sujeito → infinitivo sem to.",
          options: ["borrow", "to borrow", "borrowing", "borrowed"],
          correctIndex: 0,
        },
        {
          prompt: "We'd rather you ___ him the money.",
          answer: "hadn't lent",
          explanation: "Preferência sobre o passado → past perfect.",
          options: ["didn't lend", "haven't lent", "wouldn't lend", "hadn't lent"],
          correctIndex: 3,
        },
        {
          prompt: "I wish I ___ rich.",
          answer: "were",
          explanation: "Desejo presente com be → were (was também aceito).",
          options: ["am", "were", "have been", "will be"],
          correctIndex: 1,
        },
        {
          prompt: "If only I ___ a lottery ticket this morning!",
          answer: "'d bought",
          explanation: "Arrependimento passado → past perfect.",
          options: ["buy", "bought", "'d bought", "have bought"],
          correctIndex: 2,
        },
        {
          prompt: "I wish I ___ find a job that pays well.",
          answer: "could",
          explanation: "Wish + could para habilidade.",
          options: ["could", "can", "would", "will"],
          correctIndex: 0,
        },
        {
          prompt: "She looks as if she ___ really wealthy.",
          answer: "is",
          explanation: "Comparação possível → presente; were indicaria que não é verdade.",
          options: ["were", "had been", "would be", "is"],
          correctIndex: 3,
        },
        {
          prompt: "Tony looks as if someone ___ him a million euros.",
          answer: "had just handed",
          explanation: "Comparação irreal sobre o passado → past perfect.",
          options: ["has just handed", "just handed", "had just handed", "would just hand"],
          correctIndex: 2,
        },
      ],
    },
    {
      id: "fala",
      title: "3. Fale em voz alta",
      body: [
        "Leia o prompt, responda em voz alta usando a estrutura-alvo e só então veja o modelo. Não há microfone nem correção automática: compare sua fala com o modelo e repita.",
      ],
      exercises: [
        {
          prompt: "Você quer mudar seu horário de trabalho. Faça o pedido de forma educada.",
          answer: "I was wondering if it would be possible to change my working hours.",
          explanation: "Pedido educado: I was wondering + if it would be possible.",
        },
        {
          prompt: "Fale de uma decisão que você se arrepende. Use I wish / If only.",
          answer: "I wish I had kept studying for the civil service exams. If only I hadn't stopped.",
          explanation: "Arrependimento passado: wish/if only + past perfect.",
        },
        {
          prompt: "Expresse uma preferência sobre o que você e um colega devem fazer.",
          answer: "I'd rather we focused on the client report than started a new feature.",
          explanation: "Would rather + sujeito diferente → past simple.",
        },
        {
          prompt: "Diga o que já era hora de você mudar na sua rotina.",
          answer: "It's high time I started going to the gym regularly.",
          explanation: "It's high time + past simple.",
        },
        {
          prompt: "Descreva alguém que age como se fosse algo que não é.",
          answer: "He acts as if he were the boss, but he's just an intern.",
          explanation: "As if + comparação irreal → past simple.",
        },
        {
          prompt: "Imagine que você pudesse morar em qualquer lugar. O que escolheria e por quê?",
          answer: "If I could live anywhere, I'd choose Lisbon, because of the light and the food.",
          explanation: "Segundo condicional: if + past simple, would + infinitivo.",
        },
      ],
    },
  ],
}

lessonContents[unrealTimePractice.id] = unrealTimePractice
