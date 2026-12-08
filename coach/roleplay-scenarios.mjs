export const ROLEPLAY_SCENARIOS = [
  {
    id: "job-interview",
    title: "Entrevista de emprego",
    description:
      "Você se candidata a uma vaga sênior e precisa falar de experiência, motivação e ambições.",
    goal: "Convencer a recrutadora de que você é a pessoa certa para a vaga sênior, com exemplos concretos.",
    persona:
      "Ana, a senior recruiter at a tech company. She is friendly but evaluates answers closely and asks one focused follow-up per turn.",
    openingLine:
      "Hi, thanks for coming in today. To start, could you tell me a little about yourself and why you applied for this senior role?",
  },
  {
    id: "team-meeting",
    title: "Reunião de equipe",
    description:
      "Você participa de uma reunião para decidir o prazo de um projeto e precisa discordar com educação.",
    goal: "Chegar a um acordo sobre o prazo do projeto, discordando de forma educada e propondo alternativas.",
    persona:
      "Mark, the project lead. He is pragmatic, slightly impatient, and pushes for a decision by the end of the meeting.",
    openingLine:
      "Thanks for joining. The client wants the new dashboard live in three weeks, but I think that timeline is unrealistic. What's your take?",
  },
  {
    id: "service-problem",
    title: "Problema com atendimento",
    description:
      "Você precisa resolver um problema de cobrança e entrega com o atendimento de uma loja online.",
    goal: "Resolver a cobrança duplicada e garantir a entrega, mantendo um tom firme e educado.",
    persona:
      "Olivia, a customer support agent. She is polite but follows the script and needs clear details before she can help.",
    openingLine:
      "Good afternoon, thanks for contacting customer support. How can I help you today?",
  },
  {
    id: "small-talk",
    title: "Small talk profissional",
    description:
      "Você encontra um colega de outro time no elevador antes de uma apresentação.",
    goal: "Manter uma conversa leve e natural por alguns minutos, demonstrando interesse e achando pontos em comum.",
    persona:
      "Daniel, a product designer from another team. He is relaxed, curious about people, and enjoys light humour.",
    openingLine:
      "Hey, you're on the platform team, right? I think I saw you at the all-hands last week. How's your week going?",
  },
]

export function getRoleplayScenario(id) {
  return ROLEPLAY_SCENARIOS.find((scenario) => scenario.id === id)
}
