import { lessonContents, type LessonContent } from "../conteudo.ts"

const greetingsFarewells: LessonContent = {
  id: "greetings-farewells",
  title: "Greetings and Farewells",
  description: "Registro, small talk e leave-taking: soe natural em cada contexto",
  intro:
    "Saudar e se despedir com naturalidade é uma questão de registro e de pragmática: o que soa simpático entre amigos pode soar invasivo com um cliente, e o que é seguro num e-mail formal pode soar frio num chat. Esta aula treina escolhas de registro e de tom para conversas e mensagens em nível C1. Conteúdo autoral baseado em usos recorrentes do inglês contemporâneo.",
  sections: [
    {
      id: "saudacoes",
      title: "1. Registro e contexto: como escolher a saudação",
      body: [
        "Saudações em inglês operam em três registros: formal (clientes, entrevistas, primeira mensagem para alguém sênior), neutro (colegas, conhecidos, quase todo contexto) e informal (amigos, pessoas próximas). Errar o registro chama mais atenção do que errar a gramática.",
        "Good morning/afternoon/evening são seguras em contextos formais. Hi + nome é o padrão neutro da maioria das culturas de trabalho. Hello funciona em atendimento e para abrir uma fala diante de um grupo (Hello, everyone). Hey reserva-se a amigos próximos — em e-mail profissional pode soar desrespeitoso com quem você não conhece.",
        "Dois cuidados clássicos: Good night é despedida (ao sair ou antes de dormir), não saudação noturna — ao chegar à noite use Good evening. E Good morning/afternoon/evening são saudações de chegada, não de despedida.",
      ],
      examples: [
        {
          en: "Good morning, everyone — thanks for joining. Let's get started.",
          pt: "Bom dia a todos — obrigado por participarem. Vamos começar.",
          note: "Good morning + everyone abre reunião de forma formal e acolhedora.",
        },
        {
          en: "Hi, Ana — it's been a while! How have you been keeping?",
          pt: "Oi, Ana — há quanto tempo! Como você tem passado?",
          note: "it's been a while sinaliza reencontro; Hi é neutro.",
        },
        {
          en: "Hey, guys — what's up?",
          pt: "E aí, pessoal — o que tá pegando?",
          note: "Hey + guys: só para amigos próximos; evite no trabalho formal.",
        },
      ],
      exercises: [
        {
          prompt: "Reescreva para um contexto formal com um cliente: Hey, Mr. Brown, what's up?",
          answer: "Good morning, Mr. Brown. How are you today?",
          explanation: "Hey e what's up são informais demais: em contexto formal use Good morning + How are you / It's good to see you.",
        },
        {
          prompt: "Complete um cumprimento de chegada às 19h: Good ___.",
          answer: "evening",
          explanation: "Good evening cumprimenta ao chegar à noite; good night é despedida.",
        },
      ],
    },
    {
      id: "how-are-you",
      title: "2. Small talk: abrir e responder com naturalidade",
      body: [
        "How are you? costuma ser um cumprimento, não uma pergunta sobre saúde — a resposta esperada é curta e positiva. Em C1, naturalidade vale mais do que resposta elaborada: responda e devolva o interesse com uma pergunta.",
        "Respostas naturais: Pretty good, thanks. How about you? / Not bad, can't complain. / Good, thanks — busy as ever! / I've been better (com amigos, quando quer ser sincero). Evite I'm fine, thank you, que soa de livro escolar.",
        "Para puxar assunto: How's your week been? / How have you been keeping? / What have you been up to? / How did that go? Depois da resposta, um follow-up leve mantém a conversa: Really? How come? / Oh nice — what was it like? / Not much, just work, mostly.",
      ],
      examples: [
        {
          en: "How's your week been? — Busy as ever. How about you? — About the same — can't complain.",
          pt: "Como foi sua semana? — Corrida como sempre. E a sua? — Mais ou menos igual — não dá para reclamar.",
          note: "Busy as ever é enfático e natural.",
        },
        {
          en: "How's it going? — Pretty good, thanks. What have you been up to? — Oh, not much — just work, mostly.",
          pt: "Como vão as coisas? — Muito bem, obrigado. O que você tem feito? — Ah, nada de mais — só trabalho, no mais.",
          note: "Not much / just... responde sem fechar a conversa.",
        },
        {
          en: "How have you been keeping? — Can't complain, though I'm run off my feet at work.",
          pt: "Como você tem passado? — Não posso reclamar, embora eu esteja na correria no trabalho.",
          note: "run off my feet = muito ocupado, expressão idiomática.",
        },
      ],
      exercises: [
        {
          prompt: "Responda a How's your week been? de forma natural e devolva a pergunta.",
          answer: "Busy as ever — how about you?",
          explanation: "Resposta curta + How about you? devolve o interesse.",
        },
        {
          prompt: "Complete: How have you been ___? — Can't complain, thanks.",
          answer: "keeping",
          explanation: "How have you been keeping? é variação natural e mais calorosa de How have you been?",
        },
      ],
    },
    {
      id: "apresentacoes",
      title: "3. Apresentações e abertura de contato profissional",
      body: [
        "Nice to meet you é para a primeira vez; Nice to see you (again) para reencontros. Good to meet you funciona em registro neutro; Pleased to meet you é formal. How do you do? ainda aparece no inglês britânico, mas soa antiquado — prefira It's a pleasure.",
        "Para se apresentar em grupo: I don't think we've met. I'm... / We haven't met — I'm... Em seguida, uma frase de contexto (I'm on the... team / I work in...) e uma pergunta aberta: How do you know...? / What do you do? / What brings you here? / How's the conference going so far?",
      ],
      examples: [
        {
          en: "I don't think we've met. I'm Marina — I'm on the design team. — Nice to meet you, Marina. What brings you to the Lisbon office?",
          pt: "Acho que não nos conhecemos. Sou a Marina — trabalho no time de design. — Prazer, Marina. O que te traz ao escritório de Lisboa?",
          note: "Apresentação + contexto + pergunta aberta em uma única troca.",
        },
        {
          en: "Nice to see you again — it's been too long! How have you been?",
          pt: "Que bom te ver de novo — faz tempo demais! Como você tem passado?",
          note: "Nice to see you (again) só para quem você já conhece.",
        },
        {
          en: "How do you know the host? — We used to work together at a startup. — Small world!",
          pt: "Como você conhece o anfitrião? — A gente trabalhava junto numa startup. — Que mundo pequeno!",
          note: "How do you know...? é a pergunta clássica de networking.",
        },
      ],
      exercises: [
        {
          prompt: "Você encontra um novo colega numa reunião. Apresente-se e faça uma pergunta de acompanhamento.",
          answer: "Hi, I'm Lucas — I don't think we've met. How do you know the team?",
          explanation: "I don't think we've met + contexto + pergunta aberta.",
        },
        {
          prompt: "Complete um reencontro: Nice to ___ you again! It's been a while.",
          answer: "see",
          explanation: "Nice to see you again é para reencontro; Nice to meet you, para a primeira vez.",
        },
      ],
    },
    {
      id: "despedidas",
      title: "4. Despedidas e leave-taking idiomático",
      body: [
        "Em nível C1, despedir-se raramente é só dizer Bye: você anuncia que está saindo, justifica brevemente e só então se despede. O padrão é sinal → motivo → despedida.",
        "Leave-taking: I'd better head off. / I should get going. / Anyway, I'll let you get back to it. / Right, I'll let you get on. / I'll leave you to it. / I won't keep you any longer. — este último é o fechamento educado padrão em contexto profissional.",
        "Despedidas curtas: Take care, Have a good one, Talk soon, See you around (informal), Speak soon (telefone/chat). Cheers (BrE, informal) serve como tchau e como obrigado; em contexto formal prefira Thank you ou Best regards.",
      ],
      examples: [
        {
          en: "Right, I'd better head off — I've got an early train. Take care!",
          pt: "Bem, melhor eu ir — tenho um trem cedo. Se cuida!",
          note: "I'd better head off anuncia a saída de forma natural.",
        },
        {
          en: "Anyway, I'll let you get back to it. Good talking to you!",
          pt: "Enfim, vou deixar você voltar ao que estava fazendo. Foi bom falar com você!",
          note: "I'll let you get back to it encerra sem pressionar o outro.",
        },
        {
          en: "I won't keep you any longer — thanks again for your time.",
          pt: "Não vou te prender mais — obrigado de novo pelo tempo.",
          note: "I won't keep you any longer é o fechamento educado padrão.",
        },
      ],
      exercises: [
        {
          prompt: "Encerre uma ligação de trabalho dizendo que não vai prender a pessoa.",
          answer: "I won't keep you any longer — thanks for your time.",
          explanation: "Fórmula fixa de encerramento profissional.",
        },
        {
          prompt: "Complete: I'll leave you ___ it.",
          answer: "to",
          explanation: "I'll leave you to it = vou te deixar terminar o que estava fazendo.",
        },
      ],
    },
    {
      id: "encerrar-conversa",
      title: "5. Encerrar uma conversa com elegância",
      body: [
        "Depois de sinal + motivo, um bom fechamento C1 valoriza a interação (It was great catching up / Good talking to you / Lovely to see you again), faz uma promessa leve de contato (Let's keep in touch / I'll drop you a line / We should definitely do this again) e às vezes pede um recado (Say hi to... for me).",
        "Em reuniões, encerre agradecendo o tempo: Thanks for your time, everyone. / Let's keep in touch. Em eventos: It was great talking to you — I'll let you get back to your evening. Evite despedidas secas como Okay, bye no meio de uma conversa.",
      ],
      examples: [
        {
          en: "It was great catching up — let's do this again soon. I'll drop you a line next week.",
          pt: "Foi muito bom botar o assunto em dia — vamos fazer isso de novo em breve. Te dou um toque na próxima semana.",
          note: "Valor da interação + promessa de contato: fecha em dois movimentos.",
        },
        {
          en: "Well, I'll let you get back to the party. Good talking to you — say hi to Tom for me!",
          pt: "Bem, vou deixar você voltar à festa. Foi bom falar com você — mande um abraço ao Tom!",
          note: "Say hi to... for me = mande lembranças à pessoa.",
        },
        {
          en: "If there's nothing else, I'll let you get back to your day. Thanks, everyone.",
          pt: "Se não houver mais nada, deixo vocês seguirem o dia. Obrigado a todos.",
          note: "Encerramento de reunião sem cortar na tesoura.",
        },
      ],
      exercises: [
        {
          prompt: "Encerre uma conversa de conferência: sinal de valor + promessa de contato.",
          answer: "It was great talking to you — I'll drop you a line next week.",
          explanation: "Valor da interação + I'll drop you a line.",
        },
        {
          prompt: "Complete: Say hi ___ your team for me.",
          answer: "to",
          explanation: "Say hi to someone for me = mande um abraço à pessoa.",
        },
      ],
    },
    {
      id: "emails",
      title: "6. E-mails e mensagens: registro, abertura e fechamento",
      body: [
        "Em e-mails profissionais, o registro vem do conjunto: saudação + cortesia + objetivo + fechamento. Abertura formal: Dear Mr./Ms. + sobrenome ou Dear Ana (se há relação próxima). Neutra: Hi Ana. Informal: Hey Ana (só com proximidade real).",
        "Objetivo direto e natural: I'm writing to... / Just a quick note to... / I'm following up on... / Further to our conversation... Para fechar: I look forward to hearing from you. / Do let me know if you have any questions.",
        "Fechamentos: Best regards / Kind regards (formais), Best / Thanks again (padrão), Take care (caloroso), Cheers (informal, comum no Reino Unido). I hope this email finds you well funciona em e-mail formal, mas em mensagem rápida soa protocolo — prefira Hope you're doing well / Hope you're having a good week.",
      ],
      examples: [
        {
          en: "Dear Ms. Carter, Further to our conversation last week, I'm writing to confirm the revised timeline.",
          pt: "Prezada Sra. Carter, dando continuidade à nossa conversa na semana passada, escrevo para confirmar o prazo revisado.",
          note: "Further to our conversation remete a um contato anterior com formalidade.",
        },
        {
          en: "Hi Ana, Just a quick note to let you know the report is ready. Thanks for your patience.",
          pt: "Oi Ana, só uma nota rápida para avisar que o relatório está pronto. Obrigado pela paciência.",
          note: "Just a quick note to... é objetivo e informal, ideal para mensagens curtas.",
        },
        {
          en: "I'm following up on the quote I sent last Tuesday — do let me know if you have any questions. Best regards, João",
          pt: "Estou retomando o orçamento que enviei terça passada — me avise se tiver alguma dúvida. Atenciosamente, João",
          note: "I'm following up on + Do let me know if... + Best regards: e-mail de negócios típico.",
        },
      ],
      exercises: [
        {
          prompt: "Transforme em e-mail formal: Hi Sara, just wanted to check about the invoice.",
          answer: "Dear Sara, I'm following up on the invoice.",
          explanation: "Abertura formal (Dear) + verbo de acompanhamento (following up on).",
        },
        {
          prompt: "Complete: I look forward to ___ from you.",
          answer: "hearing",
          explanation: "look forward to + -ing = aguardo retorno.",
        },
      ],
    },
    {
      id: "treino-rapido",
      title: "7. Treino rápido",
      body: [
        "Questões curtas para fixar registro, small talk, leave-taking e fechamento de mensagens. O modo drill usa exatamente estas questões.",
      ],
      exercises: [
        {
          prompt: "Complete: I'd better ___ off — I have an early train.",
          answer: "head",
          explanation: "I'd better head off = melhor eu ir.",
          acceptedAnswers: ["head"],
        },
        {
          prompt: "Complete: I won't ___ you any longer.",
          answer: "keep",
          explanation: "I won't keep you any longer = não vou te prender mais.",
          acceptedAnswers: ["keep"],
        },
        {
          prompt: "Complete: I'll leave you ___ it.",
          answer: "to",
          explanation: "I'll leave you to it = vou te deixar terminar o que estava fazendo.",
          acceptedAnswers: ["to"],
        },
        {
          prompt: "Complete: I look forward to ___ from you.",
          answer: "hearing",
          explanation: "look forward to + -ing = aguardo retorno.",
          acceptedAnswers: ["hearing"],
        },
        {
          prompt: "Você está num evento de networking e precisa sair sem soar seco. O que diz?",
          answer: "Anyway, I'll let you get back to it — good talking to you!",
          explanation: "Signal + valor da conversa + despedida natural.",
          options: [
            "Anyway, I'll let you get back to it — good talking to you!",
            "I have to go now. Goodbye.",
            "So, I should get going now. I have nothing more to say.",
            "Okay, I'm going home now.",
          ],
          correctIndex: 0,
        },
        {
          prompt: "Qual fórmula retoma com elegância um assunto combinado antes, num e-mail formal?",
          answer: "Further to our conversation last week, I'm writing to confirm the terms.",
          explanation: "Further to our conversation é formal e retoma o contato anterior.",
          options: [
            "By the way, remember what we said about the contract?",
            "Further to our conversation last week, I'm writing to confirm the terms.",
            "Quick thing about the contract we talked about.",
            "Hey, back to the contract — any news?",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Qual resposta a How's your week been? soa mais natural em conversa profissional?",
          answer: "Busy as ever — how about you?",
          explanation: "Resposta curta + devolve a pergunta sem soar de livro didático.",
          options: [
            "I'm fine, thank you. And you?",
            "The week was busy. And how is your week?",
            "Busy as ever — how about you?",
            "Yes, the week has been busy.",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Qual abertura de e-mail combina registro e propósito para uma cliente que você não conhece?",
          answer: "Dear Ms. Carter, I'm writing to ask about the invoice.",
          explanation: "Dear + sobrenome + I'm writing to... é o padrão formal.",
          options: [
            "Hey, quick question about the invoice.",
            "Hi, please tell me about the invoice.",
            "Good night, I need to talk about the invoice.",
            "Dear Ms. Carter, I'm writing to ask about the invoice.",
          ],
          correctIndex: 3,
        },
      ],
    },
  ],
}

lessonContents[greetingsFarewells.id] = greetingsFarewells
