import { lessonContents, type LessonContent } from "../conteudo.ts"

const greetingsFarewells: LessonContent = {
  id: "greetings-farewells",
  title: "Greetings and Farewells",
  description: "Saudações e despedidas naturais: registro, contexto e encerramento",
  intro:
    "Saudar e se despedir bem vai além de Hello e Goodbye: horário, registro e proximidade mudam o que soa natural. Conteúdo autoral de uso cotidiano e profissional do inglês.",
  sections: [
    {
      id: "saudacoes",
      title: "1. Saudações por contexto e registro",
      body: [
        "A saudação muda conforme o horário, a formalidade e a proximidade com a pessoa. Em contexto profissional ou com quem você acabou de conhecer, prefira Good morning/afternoon/evening, Hello ou Hi + nome; entre amigos próximos, Hey é natural.",
        "Cuidado com Good night: é despedida (ao sair ou antes de dormir), nunca saudação de chegada. Ao chegar à noite, use Good evening. Evite How do you do? — soa antiquado hoje em dia.",
      ],
      examples: [
        {
          en: "Good morning, everyone. Thanks for joining.",
          pt: "Bom dia a todos. Obrigado por participarem.",
          note: "Good morning é seguro para clientes, entrevistas e reuniões.",
        },
        {
          en: "Hi, Ana — it's good to see you again!",
          pt: "Oi, Ana — que bom te ver de novo!",
          note: "Hi + nome + it's good to see you soa natural em quase todo contexto.",
        },
        {
          en: "Good evening. Table for two, please.",
          pt: "Boa noite. Mesa para dois, por favor.",
          note: "Good evening: encontro noturno. Good night só ao se despedir.",
        },
      ],
      exercises: [
        {
          prompt: "Cumprimente à noite, ao chegar a um restaurante: Good night ou Good evening?",
          answer: "Good evening.",
          explanation: "Good evening cumprimenta ao chegar à noite; good night é só despedida.",
        },
        {
          prompt: "Complete: It's good to ___ you again!",
          answer: "see",
          explanation: "It's good to see you again = que bom te ver de novo.",
        },
      ],
    },
    {
      id: "how-are-you",
      title: "2. How are you? e respostas naturais",
      body: [
        "How are you? em inglês costuma ser um cumprimento, não uma pergunta sobre saúde. A resposta esperada é curta e positiva — e devolver a pergunta mantém a conversa viva.",
        "Evite I'm fine, thank you (soa de livro escolar). Prefira Not bad, thanks, Pretty good, Can't complain ou Good, thanks. Com alguém próximo, você pode ser mais sincero: I've been better ou Could be worse.",
        "Variações comuns: How's it going? (informal), How have you been? (quando faz tempo que se viram), How are things? e What's up? (muito informal).",
      ],
      examples: [
        {
          en: "How's it going? — Pretty good, thanks. And you?",
          pt: "Como vão as coisas? — Muito bem, obrigado. E você?",
          note: "Resposta curta + And you? mantém a conversa viva.",
        },
        {
          en: "How have you been? — Not bad, can't complain. Work's been busy.",
          pt: "Como você tem passado? — Nada mal, não posso reclamar. O trabalho tem sido corrido.",
          note: "How have you been funciona quando faz tempo que se viram.",
        },
      ],
      exercises: [
        {
          prompt: "Responda a How are you? de forma natural e devolva a pergunta.",
          answer: "Not bad, thanks. And you?",
          explanation: "Resposta curta e natural, seguida de And you?",
        },
        {
          prompt: "Complete: How have you ___? — Can't complain.",
          answer: "been",
          explanation: "How have you been? = como você tem passado?",
        },
      ],
    },
    {
      id: "apresentacoes",
      title: "3. Apresentações e primeiros contatos",
      body: [
        "Ao conhecer alguém pela primeira vez, use Nice to meet you (prazer em conhecê-lo). Quando já se conhecem, Nice to see you de novo. Em registro mais formal: Pleased to meet you.",
        "Para se apresentar sem intermediário: I don't think we've met. I'm... — educado em reuniões e eventos. Em seguida, perguntas seguras para abrir conversa: How do you know the host? What do you do? How's the conference going?",
      ],
      examples: [
        {
          en: "Nice to meet you. I'm Lucas — I work in customer support.",
          pt: "Prazer em conhecê-lo. Sou o Lucas — trabalho com suporte ao cliente.",
          note: "Nice to meet you só na primeira apresentação.",
        },
        {
          en: "I don't think we've met. I'm Marina, from the design team.",
          pt: "Acho que não nos conhecemos. Sou a Marina, da equipe de design.",
          note: "Forma educada de abrir uma apresentação em grupo.",
        },
        {
          en: "How do you know the host? — We used to work together.",
          pt: "Como você conhece o anfitrião? — A gente trabalhava junto.",
          note: "Pergunta leve para iniciar conversa em um evento.",
        },
      ],
      exercises: [
        {
          prompt: "Você encontra um colega novo numa reunião e se apresenta.",
          answer: "Hi, I'm Lucas. I don't think we've met.",
          explanation: "Hi + I'm... + I don't think we've met é natural em contexto profissional.",
        },
        {
          prompt: "Complete: Nice to ___ you. — Nice to meet you too.",
          answer: "meet",
          explanation: "Nice to meet you: primeira vez.",
        },
      ],
    },
    {
      id: "despedidas",
      title: "4. Despedidas do dia a dia",
      body: [
        "Para despedidas curtas: Bye, See you later/soon, Talk soon, Take care, Have a good day/weekend e Have a good one (informal). Em inglês britânico, Cheers também funciona como tchau informal.",
        "See you... é flexível: See you tomorrow / See you next week. Have a good one serve para qualquer hora do dia — e evita o risco de usar Good night ao sair de um encontro noturno.",
      ],
      examples: [
        {
          en: "Okay, I'm heading off. Have a good weekend!",
          pt: "Tá, vou indo. Bom fim de semana!",
          note: "Have a good + período é a despedida padrão.",
        },
        {
          en: "See you next week. Take care!",
          pt: "Até a próxima semana. Se cuida!",
          note: "Take care é amigável e levemente afetuoso.",
        },
        {
          en: "Right, I'd better go. Bye, everyone!",
          pt: "Bem, melhor eu ir. Tchau a todos!",
          note: "I'd better go anuncia a saída antes do bye.",
        },
      ],
      exercises: [
        {
          prompt: "Despeça-se de um colega na sexta à tarde.",
          answer: "Have a good weekend! See you Monday.",
          explanation: "Fim de semana → Have a good weekend + See you...",
        },
        {
          prompt: "Complete: I'd better ___ going. Bye!",
          answer: "get",
          explanation: "I'd better get going = melhor eu ir.",
        },
      ],
    },
    {
      id: "encerrar-conversa",
      title: "5. Encerrar conversas com educação",
      body: [
        "Sair de uma conversa sem parecer grosseiro pede três movimentos: um sinal de encerramento, uma justificativa breve e a despedida. Exemplos: Well, it was great catching up, but I should get going. / I'd better head off.",
        "Em contexto profissional: I won't keep you any longer. / Thanks for your time. Depois de uma reunião: Thanks, everyone — let's keep in touch. Em mensagem: I'll drop you a line.",
      ],
      examples: [
        {
          en: "Well, it was great catching up, but I should get going.",
          pt: "Bem, foi muito bom botar o assunto em dia, mas já preciso ir.",
          note: "it was great catching up sinaliza o fechamento da conversa.",
        },
        {
          en: "I won't keep you any longer. Thanks for your time.",
          pt: "Não vou te prender mais. Obrigado pelo seu tempo.",
          note: "I won't keep you any longer é educado num contexto profissional.",
        },
        {
          en: "Let's keep in touch — I'll drop you a line next week.",
          pt: "Vamos manter contato — te dou um toque na próxima semana.",
          note: "drop someone a line = mandar uma mensagem breve.",
        },
      ],
      exercises: [
        {
          prompt: "Encerre uma conversa rápida numa conferência de forma educada.",
          answer: "Well, it was great talking to you, but I should get going.",
          explanation: "Sinal de encerramento + motivo + despedida.",
        },
        {
          prompt: "Complete: I ___ keep you any longer.",
          answer: "won't",
          explanation: "I won't keep you any longer = não vou te prender mais.",
        },
      ],
    },
    {
      id: "emails",
      title: "6. E-mails e mensagens: abertura e fechamento",
      body: [
        "Em e-mails profissionais, a abertura costuma ser Dear + nome (formal) ou Hi + nome (mais comum hoje). Hope you're doing well funciona como cortesia; para ir direto ao ponto: I'm writing to... / Just a quick note to...",
        "Fechamentos: Best regards / Kind regards (formal), Best / Thanks / Thanks again (padrão), Take care (caloroso) e Cheers (informal, mais comum no Reino Unido). Evite Goodbye num e-mail — use um desses fechamentos.",
      ],
      examples: [
        {
          en: "Hi Maria, Hope you're doing well. I'm writing to confirm Friday's meeting.",
          pt: "Olá Maria, espero que esteja bem. Escrevo para confirmar a reunião de sexta.",
          note: "Hi + nome + Hope you're doing well = abertura padrão de e-mail.",
        },
        {
          en: "Thanks again for your help. Best regards, João",
          pt: "Obrigado de novo pela ajuda. Atenciosamente, João",
          note: "Best regards encerra e-mails formais.",
        },
        {
          en: "Dear Mr. Brown, I'm writing to ask about the invoice.",
          pt: "Prezado Sr. Brown, escrevo para perguntar sobre a fatura.",
          note: "Dear + sobrenome é o tratamento formal.",
        },
      ],
      exercises: [
        {
          prompt: "Abra um e-mail formal para um cliente chamado Mr. Brown.",
          answer: "Dear Mr. Brown, I hope you're doing well.",
          explanation: "Dear + sobrenome é o padrão formal; Hope you're doing well suaviza a abertura.",
        },
        {
          prompt: "Complete: I'm writing to ___ about the invoice.",
          answer: "ask",
          explanation: "I'm writing to ask about... = escrevo para perguntar sobre...",
        },
      ],
    },
    {
      id: "treino-rapido",
      title: "7. Treino rápido",
      body: [
        "Questões curtas para fixar saudações, respostas a How are you?, despedidas e fechamentos. O modo drill usa exatamente estas questões.",
      ],
      exercises: [
        {
          prompt: "Complete: Good ___, everyone. Thanks for joining.",
          answer: "morning",
          explanation: "Good morning = cumprimento da manhã (até o meio-dia).",
          acceptedAnswers: ["morning"],
        },
        {
          prompt: "Complete: How have you ___? — Can't complain.",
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
          prompt: "Complete: I'd better ___ going. See you tomorrow!",
          answer: "get",
          explanation: "I'd better get going = melhor eu ir.",
          acceptedAnswers: ["get"],
        },
        {
          prompt: "Alguém pergunta How's it going?. Qual resposta é natural?",
          answer: "Pretty good, thanks. And you?",
          explanation: "Resposta curta + And you? mantém a conversa.",
          options: [
            "Pretty good, thanks. And you?",
            "I'm fine, thank you.",
            "Yes, it's going.",
            "I have 30 years.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Você chega a um jantar às 20h. O que diz?",
          answer: "Good evening.",
          explanation: "Good evening cumprimenta à noite; good night é despedida.",
          options: ["Good night.", "Good evening.", "Good afternoon.", "Good morning."],
          correctIndex: 1,
        },
        {
          prompt: "Qual é o fechamento mais adequado para um e-mail formal?",
          answer: "Best regards,",
          explanation: "Best regards é um fechamento formal e seguro.",
          options: ["Bye!", "Cheers,", "Best regards,", "Good night,"],
          correctIndex: 2,
        },
        {
          prompt: "Encerre uma conversa numa conferência, com educação. O que diz?",
          answer: "Well, it was great talking to you, but I should get going.",
          explanation: "Sinal de encerramento + justificativa + despedida.",
          options: [
            "I go now.",
            "Stop talking.",
            "Okay, bye.",
            "Well, it was great talking to you, but I should get going.",
          ],
          correctIndex: 3,
        },
      ],
    },
  ],
}

lessonContents[greetingsFarewells.id] = greetingsFarewells
