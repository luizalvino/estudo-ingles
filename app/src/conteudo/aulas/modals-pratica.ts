import { lessonContents, type LessonContent } from "../conteudo.ts"

const modalsPractice: LessonContent = {
  id: "modals-pratica",
  title: "Modals na prática",
  description: "Aquecimento, quiz e bloco de fala com modais e semi-modais",
  intro:
    "Treino de modais com correção imediata e bloco de fala: aquecimento, quiz e prompts para dizer em voz alta. Conteúdo baseado na Unit 9 (Modals and semi-modals) do livro Destination C1–C2.",
  sections: [
    {
      id: "aquecimento",
      title: "1. Aquecimento",
      body: [
        "Digite a resposta e clique em Verificar (ou aperte Enter). Vale maiúscula ou minúscula, com ou sem ponto final — o que conta é o modal e a estrutura.",
      ],
      exercises: [
        {
          prompt: "Complete: Luckily, she ___ (be able to) finish the article in time.",
          answer: "was able to",
          explanation: "Uma ocasião específica no passado → was able to.",
          acceptedAnswers: ["was able to"],
        },
        {
          prompt: "Complete: You ___ (not have to) come if you don't want to.",
          answer: "don't have to",
          explanation: "Ausência de obrigação → don't have to.",
          acceptedAnswers: ["don't have to", "do not have to"],
        },
        {
          prompt: "Complete: You ___ (should/not) have spoken to Mrs Todd like that.",
          answer: "shouldn't",
          explanation: "Crítica a uma ação passada → shouldn't have.",
          acceptedAnswers: ["shouldn't", "should not"],
        },
        {
          prompt: "Complete: They ___ (must) have heard the news by now.",
          answer: "must",
          explanation: "Certeza sobre o passado → must have.",
          acceptedAnswers: ["must"],
        },
        {
          prompt: "Complete: We ___ (needn't) have bothered preparing so much food.",
          answer: "needn't",
          explanation: "Fizemos, mas não era necessário → needn't have.",
          acceptedAnswers: ["needn't", "need not"],
        },
        {
          prompt: "Complete: I ___ (can) go on a quiz show. I'd be too scared.",
          answer: "couldn't",
          explanation: "Habilidade hipotética → couldn't.",
          acceptedAnswers: ["couldn't", "could not"],
        },
      ],
    },
    {
      id: "quiz",
      title: "2. Quiz — escolha a opção",
      body: [
        "Clique na opção correta. Itens de habilidade, permissão, conselho/crítica, obrigação e certeza.",
      ],
      exercises: [
        {
          prompt: "There's no way you ___ read when you were two!",
          answer: "could",
          explanation: "Habilidade geral no passado → could.",
          options: ["could", "can", "will be able to", "are able to"],
          correctIndex: 0,
        },
        {
          prompt: "One day, all adults ___ read and write.",
          answer: "will be able to",
          explanation: "Habilidade futura → will be able to.",
          options: ["can", "will be able to", "could", "are able to"],
          correctIndex: 1,
        },
        {
          prompt: "We ___ buy one comic each when we were kids.",
          answer: "were allowed to",
          explanation: "Permissão no passado → were allowed to.",
          options: ["are allowed to", "may", "were allowed to", "must"],
          correctIndex: 2,
        },
        {
          prompt: "You ___ have told me you were going to be late!",
          answer: "could",
          explanation: "Irritação com algo que a pessoa podia ter feito → could have.",
          options: ["must", "should", "can", "could"],
          correctIndex: 3,
        },
        {
          prompt: "You ___ have spoken to Mrs Todd like that.",
          answer: "shouldn't",
          explanation: "Crítica a uma ação passada → shouldn't have.",
          options: ["mustn't", "shouldn't", "needn't", "couldn't"],
          correctIndex: 1,
        },
        {
          prompt: "You ___ be a good communicator to be a press spokesperson.",
          answer: "have to",
          explanation: "Obrigação externa → have to.",
          options: ["mustn't", "needn't", "have to", "don't have to"],
          correctIndex: 2,
        },
        {
          prompt: "You ___ have bothered preparing so much food; nobody ate anything.",
          answer: "needn't",
          explanation: "Fizemos, mas não era necessário → needn't have.",
          options: ["mustn't", "shouldn't", "couldn't", "needn't"],
          correctIndex: 3,
        },
        {
          prompt: "It ___ be the postman; he's already been.",
          answer: "can't",
          explanation: "Certeza negativa → can't.",
          options: ["can't", "must", "will", "needn't"],
          correctIndex: 0,
        },
        {
          prompt: "They ___ have heard the news by now, surely.",
          answer: "must",
          explanation: "Certeza sobre o passado → must have.",
          options: ["can't", "needn't", "must", "shouldn't"],
          correctIndex: 2,
        },
        {
          prompt: "The weather ___ be good tomorrow, shouldn't it?",
          answer: "should",
          explanation: "Probabilidade → should.",
          options: ["must", "should", "can't", "needn't"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "fala",
      title: "3. Fale em voz alta",
      body: [
        "Leia o prompt, responda em voz alta usando o modal-alvo e só então veja o modelo. Não há microfone nem correção automática: compare sua fala com o modelo e repita.",
      ],
      exercises: [
        {
          prompt: "Peça permissão ao seu chefe para sair mais cedo hoje.",
          answer: "Would it be possible for me to leave a bit early today?",
          explanation: "Permissão educada: would/could + be possible.",
        },
        {
          prompt: "Especule por que sua amiga parece cansada.",
          answer: "She must have been working late; she can't have slept much.",
          explanation: "Dedução no passado: must have / can't have.",
        },
        {
          prompt: "Dê um conselho a um amigo que quer mudar de emprego.",
          answer: "You should update your CV before you start applying.",
          explanation: "Conselho com should.",
        },
        {
          prompt: "Diga algo que você deveria ter começado a fazer antes.",
          answer: "I should have started practising English earlier.",
          explanation: "Arrependimento/crítica passada: should have + particípio.",
        },
        {
          prompt: "Fale de uma obrigação que você teve na semana passada.",
          answer: "I had to finish a report by Friday, so I couldn't join the meeting.",
          explanation: "Obrigação passada: had to; impossibilidade: couldn't.",
        },
        {
          prompt: "Discorde de um colega com educação, usando um modal.",
          answer: "I might be wrong, but I think we should consider another option.",
          explanation: "Hedging (might be wrong) + sugestão com should.",
        },
      ],
    },
  ],
}

lessonContents[modalsPractice.id] = modalsPractice
