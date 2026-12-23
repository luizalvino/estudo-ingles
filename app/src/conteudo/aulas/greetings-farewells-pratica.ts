import { lessonContents, type LessonContent } from "../conteudo.ts"

const greetingsFarewellsPractice: LessonContent = {
  id: "greetings-farewells-pratica",
  title: "Greetings and Farewells na prática",
  description: "Aquecimento, quiz de registro e bloco de fala com saudações e despedidas",
  intro:
    "Treino de registro, small talk e leave-taking com correção imediata e bloco de fala: aquecimento, quiz de adequação e prompts para dizer em voz alta. Conteúdo autoral de uso cotidiano e profissional.",
  sections: [
    {
      id: "aquecimento",
      title: "1. Aquecimento",
      body: [
        "Digite a resposta e clique em Verificar (ou aperte Enter). Vale maiúscula ou minúscula, com ou sem ponto final — o que conta é a expressão.",
      ],
      exercises: [
        {
          prompt: "Complete: Right, I'd better ___ off. I have an early train.",
          answer: "head",
          explanation: "I'd better head off = melhor eu ir.",
          acceptedAnswers: ["head"],
        },
        {
          prompt: "Complete: Anyway, I'll let you get back ___ it.",
          answer: "to",
          explanation: "I'll let you get back to it = vou te deixar voltar ao que estava fazendo.",
          acceptedAnswers: ["to"],
        },
        {
          prompt: "Complete: I won't ___ you any longer — thanks for your time.",
          answer: "keep",
          explanation: "I won't keep you any longer = não vou te prender mais.",
          acceptedAnswers: ["keep"],
        },
        {
          prompt: "Complete: I'm following ___ on the proposal I sent last week.",
          answer: "up",
          explanation: "follow up on something = retomar/dar seguimento a algo.",
          acceptedAnswers: ["up"],
        },
        {
          prompt: "Complete: I look forward ___ hearing from you.",
          answer: "to",
          explanation: "look forward to + -ing = aguardo retorno.",
          acceptedAnswers: ["to"],
        },
        {
          prompt: "Complete: Say hi ___ your team for me.",
          answer: "to",
          explanation: "Say hi to someone for me = mande um abraço à pessoa.",
          acceptedAnswers: ["to"],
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
          prompt: "Você entra numa reunião com uma cliente estrangeira que já conhece. Qual abertura soa mais natural e profissional?",
          answer: "Good morning, Ana. It's good to see you again.",
          explanation: "Good morning + It's good to see you again: cordial e adequado para reencontro.",
          options: [
            "Good morning, Ana. It's good to see you again.",
            "Good night, Ana. How are you?",
            "Hey Ana, what's up?",
            "Nice to meet you, Ana.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Qual resposta a How's your week been? soa natural em conversa profissional?",
          answer: "Busy as ever — how about you?",
          explanation: "Resposta curta + devolve a pergunta sem soar de livro didático.",
          options: [
            "I'm fine, thank you. And you?",
            "Busy as ever — how about you?",
            "The week was busy. And how is your week?",
            "Yes, the week has been busy.",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Qual fórmula retoma com elegância um assunto combinado antes, num e-mail formal?",
          answer: "Further to our conversation last week, I'm writing to confirm the terms.",
          explanation: "Further to our conversation é formal e retoma o contato anterior.",
          options: [
            "By the way, remember what we said about the contract?",
            "Quick thing about the contract we talked about.",
            "Further to our conversation last week, I'm writing to confirm the terms.",
            "Hey, back to the contract — any news?",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Qual frase encerra uma ligação profissional de forma educada e natural?",
          answer: "I'll let you get back to your day — thanks for your time.",
          explanation: "I'll let you get back to your day encerra sem apressar o outro.",
          options: [
            "Okay, I have to hang up now, bye.",
            "I let you go now — thank you.",
            "I'm stopping the call — thanks.",
            "I'll let you get back to your day — thanks for your time.",
          ],
          correctIndex: 3,
        },
        {
          prompt: "Você está num evento de networking e quer sair sem soar seco. O que diz?",
          answer: "Anyway, I'll let you get back to it — good talking to you!",
          explanation: "Signal + valor da conversa + despedida natural.",
          options: [
            "Anyway, I'll let you get back to it — good talking to you!",
            "I have to go now. Goodbye.",
            "You probably want to talk to someone else, so bye.",
            "Okay, I'm going home now.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você quer se apresentar para um colega novo numa reunião de equipe. O que diz?",
          answer: "Hi, I'm Lucas — I don't think we've met. I'm on the support team.",
          explanation: "Hi + I'm... + I don't think we've met + contexto.",
          options: [
            "Nice to see you again. I'm Lucas.",
            "Hi, I'm Lucas — I don't think we've met. I'm on the support team.",
            "Good evening, I'm Lucas. How do you do?",
            "Hey Lucas here, what's up?",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Qual fechamento é mais adequado para um e-mail formal de acompanhamento?",
          answer: "Kind regards,",
          explanation: "Kind regards é formal e seguro; Cheers e See ya são informais.",
          options: ["Cheers,", "Take care,", "Kind regards,", "See ya,"],
          correctIndex: 2,
        },
        {
          prompt: "Qual abertura de mensagem para um colega de outro time é mais natural?",
          answer: "Hi, hope you're having a good week — just a quick question.",
          explanation: "Hi + cortesia leve + objetivo direto é o padrão em mensagens de trabalho.",
          options: [
            "To whom it may concern,",
            "Dear Sir or Madam,",
            "I am writing this message in order to...",
            "Hi, hope you're having a good week — just a quick question.",
          ],
          correctIndex: 3,
        },
      ],
    },
    {
      id: "fala",
      title: "3. Fale em voz alta",
      body: [
        "Leia a situação, responda em voz alta com duas ou três frases usando o registro adequado e só então veja o modelo. Sem microfone: compare sua fala com o modelo e repita.",
      ],
      exercises: [
        {
          prompt: "Você chega a uma reunião com uma cliente que já conhece. Cumprimente-a pelo nome, retome o assunto da última conversa e pergunte como foi a semana dela.",
          answer: "Good morning, Ana — it's good to see you again. I hope the week hasn't been too busy — how's yours been?",
          explanation: "Good morning + Nice to see you again + retomada + small talk devolvendo a pergunta.",
        },
        {
          prompt: "Você reencontra um amigo numa conferência. Puxe conversa de forma natural, sem clichê.",
          answer: "Hey, Lucas — it's been a while! What have you been up to since we last met?",
          explanation: "Hey + it's been a while + What have you been up to? para puxar assunto.",
        },
        {
          prompt: "Você precisa sair de um evento de networking sem soar seco: dê um sinal de saída, agradeça pela conversa e proponha um próximo contato.",
          answer: "Anyway, I'll let you get back to your evening — it was great talking to you. I'll drop you a line next week.",
          explanation: "Signal + valor da conversa + promessa leve de contato.",
        },
        {
          prompt: "Você está ao telefone com um fornecedor e precisa encerrar a ligação de forma educada e profissional.",
          answer: "Thanks for the update. I won't keep you any longer — have a good rest of your day.",
          explanation: "Agradecimento + I won't keep you any longer + despedida.",
        },
        {
          prompt: "Você está numa reunião de equipe e quer encerrar agradecendo a todos e mantendo o contato aberto.",
          answer: "Right, that's all from me. Thanks for your time, everyone — let's keep in touch.",
          explanation: "Fechamento de reunião com agradecimento + let's keep in touch.",
        },
        {
          prompt: "Comece um e-mail formal para uma cliente chamada Sarah retomando uma conversa da semana passada e pedindo retorno até sexta-feira.",
          answer: "Dear Sarah, Further to our conversation last week, I'm writing to confirm the proposal. I look forward to hearing from you by Friday. Best regards, ...",
          explanation: "Further to our conversation + objetivo + I look forward to + Best regards.",
        },
      ],
    },
  ],
}

lessonContents[greetingsFarewellsPractice.id] = greetingsFarewellsPractice
