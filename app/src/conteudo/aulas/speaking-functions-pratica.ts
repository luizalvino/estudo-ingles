import { lessonContents, type LessonContent } from "../conteudo.ts"

const speakingFunctionsPractice: LessonContent = {
  id: "speaking-functions-pratica",
  title: "Fala funcional na prática",
  description: "Quiz de adequação e bloco de fala para conversar em C1",
  intro:
    "Treino das funções de fala C1: hedging, discordância educada, ganhar tempo, reformular e conectar. Aquecimento, quiz de adequação e bloco de fala.",
  sections: [
    {
      id: "aquecimento",
      title: "1. Aquecimento",
      body: [
        "Digite a resposta e clique em Verificar (ou aperte Enter). Vale maiúscula ou minúscula, com ou sem ponto final — o que conta é a expressão.",
      ],
      exercises: [
        {
          prompt: "Complete: I ___ wrong, but I think we should wait.",
          answer: "might be",
          explanation: "Hedging: I might be wrong.",
          acceptedAnswers: ["might be"],
        },
        {
          prompt: "Complete: I see your ___, but I'm not sure I agree.",
          answer: "point",
          explanation: "I see your point = entendo seu ponto.",
          acceptedAnswers: ["point"],
        },
        {
          prompt: "Complete: That's a good ___. Let me think.",
          answer: "question",
          explanation: "That's a good question = boa pergunta (ganhar tempo).",
          acceptedAnswers: ["question"],
        },
        {
          prompt: "Complete: What I ___ is that we need more time.",
          answer: "mean",
          explanation: "What I mean is = o que eu quero dizer é.",
          acceptedAnswers: ["mean"],
        },
        {
          prompt: "Complete: To be ___, I'd rather not talk about it now.",
          answer: "honest",
          explanation: "To be honest = para ser sincero.",
          acceptedAnswers: ["honest"],
        },
        {
          prompt: "Complete: Would you ___ if I opened the window?",
          answer: "mind",
          explanation: "Would you mind if...? = pedido educado.",
          acceptedAnswers: ["mind"],
        },
      ],
    },
    {
      id: "quiz",
      title: "2. Quiz — escolha a resposta mais adequada",
      body: [
        "Clique na opção que soa mais natural e educada na situação. Não é gramática: é adequação funcional.",
      ],
      exercises: [
        {
          prompt: "Você discorda do seu chefe numa reunião. O que diz?",
          answer: "I see your point, but could I offer a different perspective?",
          explanation: "Reconhece o ponto e pede espaço para discordar.",
          options: [
            "I see your point, but could I offer a different perspective?",
            "You're wrong about that.",
            "That's a terrible idea.",
            "No way.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você não tem certeza de um fato. Qual é a forma mais natural?",
          answer: "As far as I know, the deadline is Friday.",
          explanation: "As far as I know limita a afirmação ao seu conhecimento.",
          options: [
            "I know for a fact the deadline is Friday.",
            "As far as I know, the deadline is Friday.",
            "The deadline is definitely Friday.",
            "Everyone knows the deadline is Friday.",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Você precisa de tempo para pensar numa pergunta difícil. O que diz?",
          answer: "That's a good question. Let me think for a second.",
          explanation: "Reconhece a pergunta e mantém o turno.",
          options: [
            "I don't know.",
            "Ask someone else.",
            "That's a good question. Let me think for a second.",
            "I have no idea.",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Você disse algo confuso e quer reformular. O que diz?",
          answer: "What I mean is that we need more time.",
          explanation: "What I mean is esclarece a intenção.",
          options: [
            "What I said is that we need more time.",
            "Repeat: we need more time.",
            "Forget it.",
            "What I mean is that we need more time.",
          ],
          correctIndex: 3,
        },
        {
          prompt: "Você quer mudar de assunto na conversa. O que diz?",
          answer: "Anyway, let's move on.",
          explanation: "Anyway sinaliza mudança de tópico.",
          options: [
            "Anyway, let's move on.",
            "Therefore, let's move on.",
            "In conclusion, let's move on.",
            "First of all, let's move on.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você quer suavizar um pedido a um colega. O que diz?",
          answer: "Could you maybe send it by Friday?",
          explanation: "Could + maybe suavizam o pedido.",
          options: [
            "Send it by Friday.",
            "Could you maybe send it by Friday?",
            "You must send it by Friday.",
            "Send it now.",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Você discorda da ideia de um colega com educação. O que diz?",
          answer: "I'm not sure that would work.",
          explanation: "I'm not sure that would work é uma discordância suave.",
          options: [
            "That's a terrible idea.",
            "You're wrong.",
            "I'm not sure that would work.",
            "No.",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Você quer retomar um assunto anterior. O que diz?",
          answer: "As I was saying...",
          explanation: "As I was saying retoma o fio da conversa.",
          options: ["By the way...", "Anyway...", "So...", "As I was saying..."],
          correctIndex: 3,
        },
        {
          prompt: "Você quer suavizar uma opinião. Qual é a melhor forma?",
          answer: "I'd say it's a bit risky.",
          explanation: "I'd say + a bit suavizam a opinião.",
          options: [
            "I'd say it's a bit risky.",
            "It's risky.",
            "It's definitely risky.",
            "Everyone knows it's risky.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você quer checar se se fez entender, com educação. O que diz?",
          answer: "Does that make sense?",
          explanation: "Does that make sense? é mais educado que Do you understand?",
          options: [
            "Do you understand?",
            "Does that make sense?",
            "You got it?",
            "Understood?",
          ],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "fala",
      title: "3. Fale em voz alta",
      body: [
        "Leia a situação, responda em voz alta usando a função-alvo e só então veja o modelo. Sem microfone: compare sua fala com o modelo e repita.",
      ],
      exercises: [
        {
          prompt: "Discorde do seu chefe com educação, numa reunião.",
          answer: "I see your point, but could I offer a different perspective?",
          explanation: "Discordância educada: reconhecer + pedir espaço.",
        },
        {
          prompt: "Você não tem certeza se um plano vai funcionar. Suavize sua opinião.",
          answer: "I might be wrong, but I'd say it's a bit risky.",
          explanation: "Hedging: I might be wrong + I'd say + a bit.",
        },
        {
          prompt: "Alguém te faz uma pergunta difícil e você precisa de tempo.",
          answer: "That's a good question. Let me think for a second.",
          explanation: "Ganhar tempo sem perder o turno.",
        },
        {
          prompt: "Você disse algo confuso; reformule a ideia.",
          answer: "What I mean is that we need more time, not more people.",
          explanation: "Reformulação: What I mean is...",
        },
        {
          prompt: "Mude de assunto numa conversa.",
          answer: "Anyway, let's move on to the next point.",
          explanation: "Marcador de discurso: Anyway.",
        },
        {
          prompt: "Suavize um pedido a um colega.",
          answer: "Could you maybe send it by Friday?",
          explanation: "Softening: Could + maybe.",
        },
      ],
    },
  ],
}

lessonContents[speakingFunctionsPractice.id] = speakingFunctionsPractice
