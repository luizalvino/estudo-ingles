import { lessonContents, type LessonContent } from "../conteudo.ts"

const modals: LessonContent = {
  id: "modals",
  title: "Modals",
  description: "Habilidade, permissão, obrigação e certeza: nuance para falar",
  intro:
    "Modais e semi-modais dão nuance à fala: habilidade, permissão, obrigação, conselho e graus de certeza. Conteúdo baseado na Unit 9 (Modals and semi-modals) do livro Destination C1–C2.",
  sections: [
    {
      id: "ability",
      title: "1. Habilidade",
      body: [
        "Can/can't: habilidade atual ou geral. Could/couldn't: habilidade no passado. Will/won't be able to: habilidade futura. Could também expressa habilidade hipotética.",
        "Para uma ocasião específica no passado, usamos was/were able to, managed to ou succeeded in — não could. Exceção: verbos de percepção (see, hear, feel) aceitam could.",
        "Could have + particípio: habilidade hipotética no passado (They could have asked better questions, but they didn't).",
      ],
      examples: [
        {
          en: "There's no way you could read when you were two!",
          pt: "Não tem como você saber ler com dois anos!",
          note: "Habilidade no passado (geral) → could.",
        },
        {
          en: "One day, maybe, all adults will be able to read and write.",
          pt: "Um dia, talvez, todos os adultos saberão ler e escrever.",
          note: "Habilidade futura → will be able to.",
        },
        {
          en: "They could have asked the Prime Minister much more searching questions.",
          pt: "Eles poderiam ter feito perguntas muito mais incisivas ao primeiro-ministro.",
          note: "Habilidade hipotética no passado → could have.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: There's no way you ___ (read) when you were two!",
          answer: "could read",
          explanation: "Habilidade geral no passado → could + infinitivo.",
        },
        {
          prompt: "Complete: One day, all adults ___ (be able to) read and write.",
          answer: "will be able to",
          explanation: "Habilidade futura → will be able to.",
        },
      ],
    },
    {
      id: "permission",
      title: "2. Permissão",
      body: [
        "May é mais formal e educado; could é intermediário; can é o mais informal. Para recusar: may not/can't.",
        "Não usamos modais para permissão no passado: usamos was/were allowed to. Could aparece em discurso indireto (Mum said we could buy one comic each).",
      ],
      examples: [
        {
          en: "May I open the window, please? It's a little stuffy in here.",
          pt: "Posso abrir a janela, por favor? Está um pouco abafado aqui.",
          note: "May: permissão formal e educada.",
        },
        {
          en: "We were allowed to buy one comic each.",
          pt: "Podíamos comprar um gibi cada um.",
          note: "Permissão no passado → were allowed to.",
        },
      ],
      exercises: [
        {
          prompt: "Peça permissão formal: ___ I open the window, please?",
          answer: "May",
          explanation: "May é a forma mais formal; Could também é educado.",
        },
        {
          prompt: "Complete: We ___ (allow) to buy one comic each.",
          answer: "were allowed",
          explanation: "Permissão no passado → was/were allowed to.",
        },
      ],
    },
    {
      id: "advice-criticism",
      title: "3. Conselho e crítica",
      body: [
        "Conselho: should, shouldn't, ought to, oughtn't to, had better. Had better só aparece na negativa interrogativa como hadn't better.",
        "Crítica a uma ação passada: should have / shouldn't have / ought to have. Irritação com algo que a pessoa podia ter feito: could have / might have.",
        "Crítica a um comportamento geral: will (He will slam the door every time). Crítica a um exemplo específico: would (You would take the car just when I wanted to go out).",
      ],
      examples: [
        {
          en: "You should try to get that poem published.",
          pt: "Você deveria tentar publicar esse poema.",
          note: "Conselho com should.",
        },
        {
          en: "You shouldn't have spoken to Mrs Todd like that.",
          pt: "Você não deveria ter falado com a Sra. Todd desse jeito.",
          note: "Crítica a uma ação passada → shouldn't have.",
        },
        {
          en: "You could have told me you were going to be late!",
          pt: "Você poderia ter me avisado que ia se atrasar!",
          note: "Irritação com algo que a pessoa podia ter feito → could have.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: You ___ (should/not) have spoken to Mrs Todd like that.",
          answer: "shouldn't",
          explanation: "Crítica a uma ação passada → shouldn't have.",
        },
        {
          prompt: "Complete: You ___ (could) have told me you were going to be late!",
          answer: "could",
          explanation: "Irritação com algo que a pessoa podia ter feito → could have.",
        },
      ],
    },
    {
      id: "obligation",
      title: "4. Obrigação",
      body: [
        "Obrigação: must (decisão pessoal), have to (obrigação externa), need to. Proibição: mustn't. Ausência de obrigação: don't have to, haven't got to, needn't, don't need to.",
        "Passado: had to, needed to. Falta de obrigação no passado: didn't have to / didn't need to (fez ou não, tanto faz) vs needn't have done (fez, mas não era necessário).",
      ],
      examples: [
        {
          en: "You have to be a good communicator to be a press spokesperson.",
          pt: "Você tem que ser um bom comunicador para ser porta-voz de imprensa.",
          note: "Obrigação externa → have to.",
        },
        {
          en: "We needn't have bothered preparing so much food.",
          pt: "Não precisávamos ter nos dado ao trabalho de preparar tanta comida.",
          note: "Fizemos, mas não era necessário → needn't have.",
        },
        {
          en: "We didn't have to wear a uniform to school today.",
          pt: "Não tivemos que usar uniforme na escola hoje.",
          note: "Não era obrigatório → didn't have to.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: You ___ (not have to) come if you don't want to.",
          answer: "don't have to",
          explanation: "Ausência de obrigação no presente → don't have to.",
        },
        {
          prompt: "Complete: We ___ (needn't) have bothered preparing so much food.",
          answer: "needn't",
          explanation: "Fizemos, mas não era necessário → needn't have.",
        },
      ],
    },
    {
      id: "certainty",
      title: "5. Graus de certeza",
      body: [
        "Certeza sobre agora/futuro: will, must, can't, could. Certeza sobre o passado: must have, can't have, will have, would have.",
        "Probabilidade: should, ought to, may/might well, could well. Possibilidade: may, might, could, might just.",
        "Probabilidade no passado: should have, may/might well have, might easily have.",
      ],
      examples: [
        {
          en: "That'll be the postman.",
          pt: "Deve ser o carteiro.",
          note: "Certeza sobre agora → will.",
        },
        {
          en: "They must have heard the news by now, surely.",
          pt: "Eles devem ter ouvido a notícia a essa altura, certamente.",
          note: "Certeza sobre o passado → must have.",
        },
        {
          en: "It can't be. He's already been.",
          pt: "Não pode ser. Ele já passou aqui.",
          note: "Certeza negativa → can't.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: They ___ (must) have heard the news by now.",
          answer: "must",
          explanation: "Certeza sobre o passado → must have.",
        },
        {
          prompt: "Complete: It ___ (can't) be the postman; he's already been.",
          answer: "can't",
          explanation: "Certeza negativa sobre agora → can't.",
        },
      ],
    },
    {
      id: "semi-modals",
      title: "6. Semi-modais",
      body: [
        "Semi-modais têm significados parecidos com os modais: need (to), ought to, had better, have (got) to.",
        "Alguns não mudam de forma (had better); outros mudam (have got to). Podem se combinar com modais: might have to, will need to.",
      ],
      examples: [
        {
          en: "You'd better check that these facts are actually true.",
          pt: "É melhor você verificar se esses fatos são realmente verdadeiros.",
          note: "Had better: conselho forte.",
        },
        {
          en: "I might have to work late tonight.",
          pt: "Talvez eu tenha que trabalhar até mais tarde hoje.",
          note: "Combinação might + have to.",
        },
      ],
      exercises: [
        {
          prompt: "Complete: You ___ (had better) check the facts.",
          answer: "had better",
          explanation: "Had better + infinitivo sem to.",
        },
        {
          prompt: "Complete: I ___ (might/have to) work late.",
          answer: "might have to",
          explanation: "Modal + semi-modal: might + have to.",
        },
      ],
    },
    {
      id: "treino-rapido",
      title: "7. Treino rápido",
      body: [
        "Questões curtas para fixar nuance, obrigação e certeza. O modo drill usa exatamente estas questões.",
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
          prompt: "It ___ be the postman; he's already been.",
          answer: "can't",
          explanation: "Certeza negativa → can't.",
          options: ["must", "will", "needn't", "can't"],
          correctIndex: 3,
        },
      ],
    },
  ],
}

lessonContents[modals.id] = modals
