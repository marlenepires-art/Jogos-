
export const POEM_TITLE = "Noé nadador";
export const POEM_LINES = [
  "Óh Noé!",
  "Já te tenho dito",
  "Que não é bonito",
  "Andares a nadar",
  "Óh Noé!",
  "Já te tenho dito",
  "Que não é bonito",
  "Andares a nadar",
  "",
  "Está frio",
  "Está chuva",
  "Ainda te podes constipar",
  "Está frio",
  "Está chuva",
  "Ainda te podes constipar"
];

export const EXERCISES = [
  { 
    id: 1, 
    question: "O Noé gosta de andar a...", 
    correctAnswer: "nadar", 
    type: "gap",
    category: "words",
    hint: "Dica: Começa com a letra N"
  },
  { 
    id: 2, 
    question: "Está frio, está...", 
    correctAnswer: "chuva", 
    type: "gap",
    category: "words",
    hint: "Dica: Cai do céu quando está nublado"
  },
  { 
    id: 3, 
    question: "Ordena as letras para formar: NOÉ", 
    correctAnswer: "Noé", 
    type: "scramble",
    category: "words",
    scrambled: ["É", "O", "N"]
  },
  { 
    id: 9, 
    question: "Não é ___ andares a nadar.", 
    correctAnswer: "bonito", 
    type: "gap", 
    category: "words",
    hint: "Dica: É o contrário de feio." 
  },
  { 
    id: 10, 
    question: "Ordena as letras para formar: CHUVA", 
    correctAnswer: "chuva", 
    type: "scramble", 
    category: "words",
    scrambled: ["U", "H", "A", "V", "C"] 
  },
  // NOVOS EXERCÍCIOS DE PALAVRAS
  {
    id: 18,
    question: "A água da banheira está...", 
    correctAnswer: "quente", 
    type: "gap",
    category: "words",
    hint: "Dica: É o contrário de fria."
  },
  {
    id: 19,
    question: "Ordena as letras para formar: CASACO", 
    correctAnswer: "casaco", 
    type: "scramble",
    category: "words",
    scrambled: ["A", "C", "O", "S", "C", "A"]
  },
  {
    id: 20,
    question: "O Noé usa óculos de...", 
    correctAnswer: "mergulho", 
    type: "gap",
    category: "words",
    hint: "Dica: Começa com M"
  },
  {
    id: 23,
    question: "Ordena as letras para formar: NADADOR", 
    correctAnswer: "nadador", 
    type: "scramble",
    category: "words",
    scrambled: ["D", "O", "N", "A", "R", "D", "A"]
  },
  {
    id: 24,
    question: "O Noé brinca com o seu ___ de borracha.", 
    correctAnswer: "patinho", 
    type: "gap",
    category: "words",
    hint: "Dica: É amarelo e faz 'quack'!"
  },
  {
    id: 27,
    question: "O Noé faz muitas ___ com as mãos na água.", 
    correctAnswer: "ondas", 
    type: "gap",
    category: "words",
    hint: "Dica: É o movimento da água."
  },
  // NOVOS EXERCÍCIOS DE FRASES
  {
    id: 13,
    question: "Escreve uma frase com a palavra NOÉ e NADAR.",
    correctAnswer: "O Noé gosta de nadar.",
    type: "free",
    category: "sentences",
    hint: "Exemplo: O Noé sabe nadar muito bem!"
  },
  {
    id: 14,
    question: "O que acontece se o Noé sair à rua com chuva? Escreve uma frase.",
    correctAnswer: "O Noé pode ficar constipado.",
    type: "free",
    category: "sentences",
    hint: "Tenta usar a palavra 'constipar' ou 'frio'."
  },
  {
    id: 15,
    question: "Cria uma frase divertida sobre o Noé na banheira.",
    correctAnswer: "A banheira do Noé tem muita espuma!",
    type: "free",
    category: "sentences",
    hint: "Usa a tua imaginação! O que tem a banheira?"
  },
  {
    id: 16,
    question: "Escreve uma frase curta para dizer ao Noé para ter cuidado.",
    correctAnswer: "Cuidado Noé, veste o teu casaco!",
    type: "free",
    category: "sentences",
    hint: "Imagina que és o amigo do Noé."
  },
  {
    id: 17,
    question: "O Noé está feliz? Escreve uma frase a explicar porquê.",
    correctAnswer: "O Noé está feliz porque gosta de água.",
    type: "free",
    category: "sentences",
    hint: "Diz o que ele sente quando está a nadar."
  },
  {
    id: 21,
    question: "O que o Noé faz se a água estiver fria? Escreve uma frase.",
    type: "free",
    category: "sentences",
    hint: "Exemplo: O Noé sai logo da banheira!"
  },
  {
    id: 22,
    question: "Como é que o Noé se sente na água? Escreve uma frase.",
    type: "free",
    category: "sentences",
    hint: "Exemplo: O Noé sente-se muito feliz na água."
  },
  {
    id: 25,
    question: "O Noé encontrou um peixinho na banheira! O que é que ele lhe disse? Escreve a fala do Noé.",
    type: "free",
    category: "sentences",
    hint: "Imagina uma conversa engraçada entre os dois!"
  },
  {
    id: 26,
    question: "Se fosses o Noé, preferias nadar na banheira ou no mar? Escreve uma frase a explicar porquê.",
    type: "free",
    category: "sentences",
    hint: "Pensa nas ondas e na temperatura da água."
  }
];

export const MEMORY_PAIRS = [
  { id: 1, type: 'text', content: 'NOÉ', matchId: 1 },
  { id: 1, type: 'image', content: '👦', matchId: 1 },
  { id: 2, type: 'text', content: 'NADAR', matchId: 2 },
  { id: 2, type: 'image', content: '🏊', matchId: 2 },
  { id: 3, type: 'text', content: 'FRIO', matchId: 3 },
  { id: 3, type: 'image', content: '❄️', matchId: 3 },
  { id: 4, type: 'text', content: 'CHUVA', matchId: 4 },
  { id: 4, type: 'image', content: '🌧️', matchId: 4 },
  { id: 5, type: 'text', content: 'CONSTIPAR', matchId: 5 },
  { id: 5, type: 'image', content: '🤧', matchId: 5 },
  { id: 6, type: 'text', content: 'BONITO', matchId: 6 },
  { id: 6, type: 'image', content: '✨', matchId: 6 },
  { id: 7, type: 'text', content: 'CASACO', matchId: 7 },
  { id: 7, type: 'image', content: '🧥', matchId: 7 },
  { id: 8, type: 'text', content: 'BANHEIRA', matchId: 8 },
  { id: 8, type: 'image', content: '🛁', matchId: 8 },
  { id: 9, type: 'text', content: 'PATINHO', matchId: 9 },
  { id: 9, type: 'image', content: '🐤', matchId: 9 },
  { id: 10, type: 'text', content: 'SABÃO', matchId: 10 },
  { id: 10, type: 'image', content: '🧼', matchId: 10 },
  { id: 11, type: 'text', content: 'ÁGUA', matchId: 11 },
  { id: 11, type: 'image', content: '💧', matchId: 11 },
  { id: 12, type: 'text', content: 'LIVRO', matchId: 12 },
  { id: 12, type: 'image', content: '📖', matchId: 12 },
];
