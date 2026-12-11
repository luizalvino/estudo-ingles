import { lessonContents, type LessonContent } from "../conteudo.ts"

const speakingFunctions: LessonContent = {
  id: "speaking-functions",
  title: "Fala funcional",
  description: "Hedging, discordância educada, ganhar tempo e reformular",
  intro:
    "As funções de fala que sustentam uma conversa C1: suavizar opiniões, discordar com educação, ganhar tempo, reformular e conectar ideias. Conteúdo autoral baseado em expressões recorrentes de inglês C1.",
  sections: [
    {
      id: "hedging",
      title: "1. Hedging: suavizar opiniões",
      body: [
        "Hedging reduz a força de uma opinião ou afirmação, deixando espaço para o outro discordar. Em vez de dizer It's risky, dizemos I'd say it's a bit risky.",
        "Expressões úteis: I'd say..., To be honest..., I might be wrong, but..., As far as I know..., It depends..., I'm not sure I'd go that far.",
      ],
      examples: [
        {
          en: "I'd say it's a bit risky, to be honest.",
          pt: "Eu diria que é um pouco arriscado, para ser sincero.",
          note: "I'd say + a bit suavizam a opinião.",
        },
        {
          en: "As far as I know, the deadline is Friday.",
          pt: "Pelo que eu sei, o prazo é sexta.",
          note: "As far as I know limita a afirmação ao seu conhecimento.",
        },
        {
          en: "I might be wrong, but I think we're missing the point.",
          pt: "Posso estar errado, mas acho que estamos perdendo o ponto.",
          note: "I might be wrong abre espaço para correção.",
        },
      ],
      exercises: [
        {
          prompt: "Suavize: It's risky.",
          answer: "I'd say it's a bit risky, to be honest.",
          explanation: "I'd say + a bit + to be honest reduzem a força da opinião.",
        },
        {
          prompt: "Complete: ___ far as I know, the meeting is at ten.",
          answer: "As",
          explanation: "As far as I know = pelo que eu sei.",
        },
      ],
    },
    {
      id: "disagreement",
      title: "2. Discordância educada",
      body: [
        "Em reuniões, discordar bem é reconhecer o ponto do outro e oferecer uma alternativa, em vez de atacar a ideia.",
        "Fórmulas: I see your point, but..., I'm not sure I agree..., Could I offer a different perspective?, That's a fair point, however...",
      ],
      examples: [
        {
          en: "I see your point, but could I offer a different perspective?",
          pt: "Entendo seu ponto, mas posso oferecer uma perspectiva diferente?",
          note: "Reconhece + pede espaço para discordar.",
        },
        {
          en: "I'm not sure I agree with that, to be honest.",
          pt: "Não tenho certeza se concordo com isso, para ser sincero.",
          note: "I'm not sure I agree é mais suave que I disagree.",
        },
        {
          en: "That's a fair point. However, we still need to consider the cost.",
          pt: "É um ponto justo. No entanto, ainda precisamos considerar o custo.",
          note: "Fair point + however mantém a discordância construtiva.",
        },
      ],
      exercises: [
        {
          prompt: "Discorde com educação: You're wrong about the deadline.",
          answer: "I see your point, but could I offer a different perspective?",
          explanation: "Reconheça o ponto e peça espaço antes de discordar.",
        },
        {
          prompt: "Complete: I'm not sure I ___ with that, to be honest.",
          answer: "agree",
          explanation: "I'm not sure I agree = forma suave de discordar.",
        },
      ],
    },
    {
      id: "buying-time",
      title: "3. Ganhar tempo",
      body: [
        "Em conversa real, você precisa de segundos para pensar sem perder o turno. Frases de espera mantêm a atenção e sinalizam que uma resposta vem.",
        "Expressões: Well, let me think..., That's a good question..., I mean..., The thing is..., How can I put this?",
      ],
      examples: [
        {
          en: "That's a good question. Let me think for a second.",
          pt: "É uma boa pergunta. Deixe-me pensar um segundo.",
          note: "Reconhece a pergunta e compra tempo.",
        },
        {
          en: "The thing is, we don't have enough time to do it properly.",
          pt: "O problema é que não temos tempo suficiente para fazer direito.",
          note: "The thing is introduz a questão central.",
        },
      ],
      exercises: [
        {
          prompt: "Ganhe tempo: responda a uma pergunta difícil sem dizer 'I don't know'.",
          answer: "That's a good question. Let me think for a second.",
          explanation: "Frases de espera mantêm o turno e soam naturais.",
        },
        {
          prompt: "Complete: The thing ___, we don't have enough time.",
          answer: "is",
          explanation: "The thing is = o problema é.",
        },
      ],
    },
    {
      id: "reformulation",
      title: "4. Reformular",
      body: [
        "Quando a primeira tentativa não ficou clara, reformule em vez de repetir. O ouvinte percebe que você está ajustando a ideia, não se perdendo.",
        "Expressões: What I mean is..., To put it another way..., In other words..., Let me rephrase that.",
      ],
      examples: [
        {
          en: "What I mean is that we need more time, not more people.",
          pt: "O que eu quero dizer é que precisamos de mais tempo, não de mais gente.",
          note: "What I mean is esclarece a intenção.",
        },
        {
          en: "To put it another way, the plan is too expensive.",
          pt: "Dizendo de outro modo, o plano é caro demais.",
          note: "To put it another way reformula a ideia.",
        },
      ],
      exercises: [
        {
          prompt: "Reformule: We need more resources. (deixe claro que é tempo, não dinheiro)",
          answer: "What I mean is that we need more time, not more money.",
          explanation: "What I mean is esclarece o ponto.",
        },
        {
          prompt: "Complete: To put it another ___, the plan is too expensive.",
          answer: "way",
          explanation: "To put it another way = dizendo de outro modo.",
        },
      ],
    },
    {
      id: "discourse-markers",
      title: "5. Marcadores de discurso",
      body: [
        "Marcadores organizam a conversa: iniciar, voltar ao assunto, mudar de tópico e encerrar.",
        "Expressões: Actually..., Anyway..., So..., By the way..., As I was saying..., Having said that..., Mind you...",
      ],
      examples: [
        {
          en: "Anyway, as I was saying, we need to finish this by Friday.",
          pt: "Enfim, como eu estava dizendo, precisamos terminar isso até sexta.",
          note: "Anyway retoma o fio; as I was saying volta ao ponto.",
        },
        {
          en: "By the way, did you get my e-mail?",
          pt: "A propósito, você recebeu meu e-mail?",
          note: "By the way introduz um tópico lateral.",
        },
        {
          en: "Having said that, I think we should still try.",
          pt: "Dito isso, acho que ainda devemos tentar.",
          note: "Having said that contrapõe ao que foi dito.",
        },
      ],
      exercises: [
        {
          prompt: "Volte ao assunto: interromperam você e você quer retomar.",
          answer: "Anyway, as I was saying...",
          explanation: "Anyway + as I was saying retomam o fio.",
        },
        {
          prompt: "Complete: ___ the way, did you get my e-mail?",
          answer: "By",
          explanation: "By the way = a propósito.",
        },
      ],
    },
    {
      id: "register-softeners",
      title: "6. Registro e softenings",
      body: [
        "Pequenas palavras suavizam pedidos e opiniões: just, a bit, perhaps, maybe, I wonder if..., Would you mind...?",
        "Compare: Send it by Friday (direto) → Could you maybe send it by Friday? (educado).",
      ],
      examples: [
        {
          en: "Could you maybe send it by Friday?",
          pt: "Você poderia talvez enviar até sexta?",
          note: "Could + maybe suavizam o pedido.",
        },
        {
          en: "Would you mind opening the window?",
          pt: "Você se importaria de abrir a janela?",
          note: "Would you mind + -ing: pedido educado.",
        },
        {
          en: "I wonder if you could give me a hand.",
          pt: "Eu queria saber se você poderia me dar uma mão.",
          note: "I wonder if... é indireto e educado.",
        },
      ],
      exercises: [
        {
          prompt: "Suavize o pedido: Send it by Friday.",
          answer: "Could you maybe send it by Friday?",
          explanation: "Could + maybe suavizam a ordem.",
        },
        {
          prompt: "Complete: Would you ___ opening the window?",
          answer: "mind",
          explanation: "Would you mind + -ing = pedido educado.",
        },
      ],
    },
    {
      id: "treino-rapido",
      title: "7. Treino rápido",
      body: [
        "Questões curtas para fixar hedging, discordância, tempo e reformulação. O modo drill usa exatamente estas questões.",
      ],
      exercises: [
        {
          prompt: "Complete: I ___ wrong, but I think we should wait.",
          answer: "might be",
          explanation: "Hedging: I might be wrong abre espaço para correção.",
          acceptedAnswers: ["might be"],
        },
        {
          prompt: "Complete: To be ___, I'd rather not talk about it now.",
          answer: "honest",
          explanation: "To be honest = para ser sincero.",
          acceptedAnswers: ["honest"],
        },
        {
          prompt: "Complete: What I ___ is that we need more time.",
          answer: "mean",
          explanation: "What I mean is = o que eu quero dizer é.",
          acceptedAnswers: ["mean"],
        },
        {
          prompt: "Complete: Would you ___ if I opened the window?",
          answer: "mind",
          explanation: "Would you mind if...? = pedido educado.",
          acceptedAnswers: ["mind"],
        },
        {
          prompt: "I see your point, but ___ I offer a different perspective?",
          answer: "could",
          explanation: "Could I offer...? é uma forma educada de discordar.",
          options: ["could", "should", "must", "need"],
          correctIndex: 0,
        },
        {
          prompt: "___ as I know, the meeting is at ten.",
          answer: "As far",
          explanation: "As far as I know = pelo que eu sei.",
          options: ["As long", "As far", "As soon", "As well"],
          correctIndex: 1,
        },
        {
          prompt: "That's a good question. ___ me think.",
          answer: "Let",
          explanation: "Let me think = deixe-me pensar (ganhar tempo).",
          options: ["Allow", "Make", "Let", "Give"],
          correctIndex: 2,
        },
        {
          prompt: "The thing ___, we don't have enough time.",
          answer: "is",
          explanation: "The thing is = o problema é.",
          options: ["are", "was", "be", "is"],
          correctIndex: 3,
        },
      ],
    },
  ],
}

lessonContents[speakingFunctions.id] = speakingFunctions
