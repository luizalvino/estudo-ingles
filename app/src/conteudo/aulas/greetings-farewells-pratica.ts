import { lessonContents, type LessonContent } from "../conteudo.ts"

const greetingsFarewellsPractice: LessonContent = {
  id: "greetings-farewells-pratica",
  title: "Greetings and Farewells na prática",
  description: "Aquecimento, quiz de registro e bloco de fala com saudações e despedidas",
  intro:
    "Treino de saudações e despedidas com correção imediata e bloco de fala: aquecimento, quiz de registro e prompts para dizer em voz alta. Conteúdo autoral de uso cotidiano e profissional.",
  sections: [
    {
      id: "aquecimento",
      title: "1. Aquecimento",
      body: [
        "Digite a resposta e clique em Verificar (ou aperte Enter). Vale maiúscula ou minúscula, com ou sem ponto final — o que conta é a expressão.",
      ],
      exercises: [
        {
          prompt: "Complete: Good ___, everyone. Thanks for joining.",
          answer: "morning",
          explanation: "Good morning = cumprimento da manhã.",
          acceptedAnswers: ["morning"],
        },
        {
          prompt: "Complete: How have you ___? — Not bad, can't complain.",
          answer: "been",
          explanation: "How have you been? = como você tem passado?",
          acceptedAnswers: ["been"],
        },
        {
          prompt: "Complete: Nice to ___ you. — Nice to meet you too.",
          answer: "meet",
          explanation: "Nice to meet you = prazer em conhecê-lo.",
          acceptedAnswers: ["meet"],
        },
        {
          prompt: "Complete: I'd better ___ going. Have a good weekend!",
          answer: "get",
          explanation: "I'd better get going = melhor eu ir.",
          acceptedAnswers: ["get"],
        },
        {
          prompt: "Complete: I won't ___ you any longer. Thanks for your time.",
          answer: "keep",
          explanation: "I won't keep you any longer = não vou te prender mais.",
          acceptedAnswers: ["keep"],
        },
        {
          prompt: "Complete: Let's ___ in touch. I'll drop you a line.",
          answer: "keep",
          explanation: "Let's keep in touch = vamos manter contato.",
          acceptedAnswers: ["keep", "stay"],
        },
      ],
    },
    {
      id: "quiz",
      title: "2. Quiz — escolha a resposta mais adequada",
      body: [
        "Clique na opção que soa mais natural na situação. Aqui o foco é registro e adequação, não gramática.",
      ],
      exercises: [
        {
          prompt: "Qual é a resposta natural para How have you been?",
          answer: "Not bad, can't complain. And you?",
          explanation: "Resposta curta e natural, devolvendo a pergunta.",
          options: [
            "Not bad, can't complain. And you?",
            "I have been fine, thank you very much.",
            "Yes, I have been.",
            "Well, thank you, how do you do?",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você é apresentado a alguém pela primeira vez. O que diz?",
          answer: "Nice to meet you.",
          explanation: "Nice to meet you é para a primeira vez; Nice to see you para reencontros.",
          options: ["Nice to see you again.", "Nice to meet you.", "Good night.", "See you later."],
          correctIndex: 1,
        },
        {
          prompt: "Você chega a uma reunião às 14h com um cliente. Qual saudação é mais adequada?",
          answer: "Good afternoon.",
          explanation: "Good afternoon cobre o início da tarde; Hey, what's up? é informal demais.",
          options: ["Good morning.", "Good evening.", "Good afternoon.", "Hey, what's up?"],
          correctIndex: 2,
        },
        {
          prompt: "Qual desses fechamentos é o mais adequado para um e-mail formal?",
          answer: "Best regards,",
          explanation: "Best regards é formal e seguro; Cheers e Bye! são informais.",
          options: ["Cheers,", "Bye!", "Take care,", "Best regards,"],
          correctIndex: 3,
        },
        {
          prompt: "Você está saindo do escritório na sexta à tarde. O que diz?",
          answer: "Have a good weekend! See you Monday.",
          explanation: "Have a good weekend é a despedida natural na sexta.",
          options: [
            "Have a good weekend! See you Monday.",
            "Good night! See you Monday.",
            "Have a good night! See you Monday.",
            "Good weekend! Bye.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Qual frase encerra uma conversa de forma educada numa conferência?",
          answer: "Well, it was great talking to you, but I should get going.",
          explanation: "Sinal de encerramento + justificativa breve + despedida.",
          options: [
            "Okay, I go now.",
            "Well, it was great talking to you, but I should get going.",
            "Stop, I must go.",
            "Bye, I don't talk more.",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Você não quer prender mais o colega na conversa. O que diz?",
          answer: "I won't keep you any longer.",
          explanation: "I won't keep you any longer = não vou te prender mais.",
          options: [
            "I won't keep you anymore.",
            "I don't keep you more.",
            "I won't keep you any longer.",
            "I not keep you longer.",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Você manda uma mensagem para um colega de outro time. Qual abertura soa mais natural?",
          answer: "Hi, hope you're doing well — just a quick question.",
          explanation: "Hi + cortesia + objetivo direto é o padrão em mensagens de trabalho.",
          options: [
            "To whom it may concern,",
            "Dear Sir or Madam,",
            "I write to inform you that...",
            "Hi, hope you're doing well — just a quick question.",
          ],
          correctIndex: 3,
        },
      ],
    },
    {
      id: "fala",
      title: "3. Fale em voz alta",
      body: [
        "Leia a situação, responda em voz alta usando a saudação ou despedida adequada e só então veja o modelo. Sem microfone: compare sua fala com o modelo e repita.",
      ],
      exercises: [
        {
          prompt: "Cumprimente um cliente numa reunião às 10h, de forma educada.",
          answer: "Good morning. It's great to see you again.",
          explanation: "Good morning + It's great to see you again: formal e cordial.",
        },
        {
          prompt: "Responda a How's it going? de forma natural e devolva a pergunta.",
          answer: "Pretty good, thanks. How about you?",
          explanation: "Resposta curta + devolver a pergunta mantém a conversa.",
        },
        {
          prompt: "Apresente-se para um colega novo numa reunião de equipe.",
          answer: "Hi, I'm Lucas. I don't think we've met — I'm on the support team.",
          explanation: "Hi + I'm... + I don't think we've met.",
        },
        {
          prompt: "Despeça-se de um colega na sexta à tarde.",
          answer: "Have a good weekend! See you on Monday.",
          explanation: "Have a good weekend + See you...",
        },
        {
          prompt: "Encerre uma conversa numa conferência dizendo que precisa ir.",
          answer: "Well, it was great talking to you, but I should get going.",
          explanation: "Sinal de fechamento + justificativa + despedida.",
        },
        {
          prompt: "Comece um e-mail para uma cliente chamada Sara, de forma formal e calorosa.",
          answer: "Dear Sara, I hope you're doing well. I'm writing to...",
          explanation: "Abertura formal + cortesia + propósito.",
        },
      ],
    },
  ],
}

lessonContents[greetingsFarewellsPractice.id] = greetingsFarewellsPractice
