// ============================================================
//  OS DADOS DO TOMÁS — edita aqui (ou pede ao Claude para editar)
// ============================================================

export type Tipo = "escola" | "treino" | "jogo" | "outro";

export type Evento = { hora: string; fim?: string; titulo: string; tipo: Tipo; local?: string };

// (EXEMPLO: troca pelos horários reais)
// Horário da escola: EBS Carolina Michaëlis (Agrupamento de Escolas Carolina Michaëlis, Porto)
const D = {
  EDF: "Educação Física", EDM: "Educação Musical", MAT: "Matemática", POR: "Português",
  ING: "Inglês", CNT: "Ciências Naturais", HGP: "História e Geografia de Portugal",
  EDV: "Educação Visual", ETL: "Educação Tecnológica", EMR: "Educação Moral e Religiosa",
  CID: "Cidadania / TIC",
};
const aula = (hora: string, fim: string, d: keyof typeof D, sala: string): Evento => ({
  hora, fim, titulo: D[d], tipo: "escola", local: `Sala ${sala}`,
});
const treinoOM = (fim: string): Evento => ({ hora: "19:00", fim, titulo: "Treino LSC", tipo: "treino", local: "Oscar Marques" });
const treinoPer: Evento = { hora: "19:00", fim: "20:00", titulo: "Treino LSC", tipo: "treino", local: "Perafita" };

// Horário semanal. 0 = Domingo, 1 = Segunda ... 6 = Sábado
export const horarioSemanal: Record<number, Evento[]> = {
  1: [
    aula("08:10", "09:55", "EDF", "GIMC"),
    aula("10:15", "11:05", "EDM", "0.01"),
    aula("11:15", "13:00", "MAT", "0.05"),
    treinoOM("20:15"),
  ],
  2: [
    aula("08:10", "09:55", "POR", "0.05"),
    aula("10:15", "11:05", "CNT", "0.05"),
    aula("11:15", "12:05", "HGP", "0.05"),
    aula("13:10", "14:00", "ING", "0.05"),
    aula("14:10", "15:00", "MAT", "0.05"),
    treinoPer,
  ],
  3: [
    aula("08:10", "09:00", "MAT", "0.05"),
    aula("09:05", "09:55", "ING", "0.05"),
    aula("10:15", "11:05", "POR", "0.06"),
    aula("11:15", "13:00", "EDV", "2.12"),
    aula("15:10", "16:00", "EMR", "0.21"),
    treinoPer,
  ],
  4: [
    aula("08:10", "09:00", "EDF", "GIMC"),
    aula("09:05", "09:55", "POR", "0.05"),
    aula("10:15", "12:05", "ETL", "2.12"),
    aula("13:10", "14:00", "CNT", "0.05"),
    aula("14:10", "15:00", "HGP", "0.05"),
    treinoOM("20:15"),
  ],
  5: [
    aula("08:10", "09:00", "ING", "0.05"),
    aula("09:05", "09:55", "MAT", "0.05"),
    aula("10:15", "11:05", "POR", "0.05"),
    aula("11:15", "12:05", "CID", "0.22 / E0.2"),
    aula("12:10", "13:00", "EDM", "0.01"),
  ],
  6: [],
  0: [],
};

export const diasSemana = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];

// Atalhos para sites (troca os links pelos que ele usa)
export const atalhos = [
  { nome: "YouTube", url: "https://www.youtube.com", icone: "youtube", cor: "#ff5a5f" },
  { nome: "Xadrez", url: "https://www.chess.com", icone: "xadrez", cor: "#9be15d" },
  { nome: "Steam", url: "https://store.steampowered.com", icone: "jogos", cor: "#5fb0ff" },
  { nome: "Printables", url: "https://www.printables.com", icone: "impressora", cor: "#ff9f43" },
  { nome: "Futebol", url: "https://www.zerozero.pt", icone: "bola", cor: "#b6f23a" },
  { nome: "Escola Virtual", url: "https://www.escolavirtual.pt", icone: "escola", cor: "#c792ff" },
];

// Apps do Google Workspace
export const googleApps = [
  { nome: "Gmail", url: "https://mail.google.com", icone: "email", cor: "#ea4335" },
  { nome: "Drive", url: "https://drive.google.com", icone: "drive", cor: "#fbbc04" },
  { nome: "Docs", url: "https://docs.google.com/document/u/0/", icone: "docs", cor: "#4285f4" },
  { nome: "Sheets", url: "https://docs.google.com/spreadsheets/u/0/", icone: "sheets", cor: "#34a853" },
  { nome: "Slides", url: "https://docs.google.com/presentation/u/0/", icone: "slides", cor: "#f9ab00" },
  { nome: "Calendar", url: "https://calendar.google.com", icone: "agenda", cor: "#4285f4" },
  { nome: "Meet", url: "https://meet.google.com", icone: "video", cor: "#00ac47" },
  { nome: "Classroom", url: "https://classroom.google.com", icone: "sala", cor: "#0f9d58" },
];

// ============================================================
//  TESTES — para adicionar um teste novo, copia um bloco e muda.
//  "certa" é o número da resposta certa (0 = primeira, 1 = segunda...)
// ============================================================

// Figuras desenhadas pelo site (components/Figura.tsx) para acompanhar uma pergunta.
export type Figura =
  | { tipo: "triangulo"; base: number; altura: number; unidade?: string }
  | { tipo: "retangulo"; largura: number; altura: number; unidade?: string }
  | { tipo: "angulo"; graus: number }
  | { tipo: "barras"; titulo?: string; dados: { nome: string; valor: number }[]; max?: number }
  | { tipo: "fracao"; partes: number; pintadas: number }
  | { tipo: "reta"; min: number; max: number; passo?: number; pontos: { letra: string; valor: number }[] }
  | { tipo: "tabuleiro"; fen: string; marcar?: string[] }
  | { tipo: "respiratorio" }
  | { tipo: "digestivo" };

type Base = { pergunta: string; figura?: Figura; explicacao?: string };

export type Pergunta =
  // Escolha múltipla (o tipo clássico; "tipo" pode ficar de fora)
  | (Base & { tipo?: "escolha"; opcoes: string[]; certa: number })
  // Problema com resposta escrita: um número (ou vários, em "partes")
  | (Base & { tipo: "numerica"; resposta: number; unidade?: string; tolerancia?: number })
  | (Base & { tipo: "problema"; partes: { texto: string; resposta: number; unidade?: string; tolerancia?: number }[] })
  // Escrever uma palavra ou expressão curta
  | (Base & { tipo: "texto"; aceitar: string[]; dica?: string })
  // Verdadeiro ou falso em várias frases
  | (Base & { tipo: "vf"; afirmacoes: { texto: string; verdadeira: boolean }[] })
  // Ligar cada item da esquerda ao da direita
  | (Base & { tipo: "associar"; pares: [string, string][] })
  // Pôr por ordem (os itens estão escritos pela ordem certa)
  | (Base & { tipo: "ordenar"; itens: string[]; dica?: string })
  // Texto com lacunas ___ para escolher a palavra certa
  | (Base & { tipo: "completar"; texto: string; lacunas: { opcoes: string[]; certa: number }[] })
  // Pintar partes de uma barra (frações)
  | (Base & { tipo: "pintar"; partes: number; pintadas: number })
  // Ajustar um ângulo com a barra deslizante
  | (Base & { tipo: "angulo"; graus: number; tolerancia?: number })
  // Clicar em casas do tabuleiro de xadrez
  | (Base & { tipo: "tabuleiro"; fen: string; certas: string[] });

export type Teste = {
  id: string;
  titulo: string;
  disciplina: string;
  icone: "calc" | "livro" | "xadrez" | "ciencia" | "mapa" | "ingles";
  cor: string;
  perguntas: Pergunta[];
};

export const anoEscolar = "6.º ano";

export const testes: Teste[] = [
  {
    id: "matematica",
    titulo: "Frações, ângulos e áreas",
    disciplina: "Matemática",
    icone: "calc",
    cor: "#6cb8ff",
    perguntas: [
      {
        pergunta: "Quanto é 3/4 + 1/8?",
        opcoes: ["4/12", "7/8", "3/8", "1"],
        certa: 1,
        explicacao: "Mesmo denominador: 3/4 = 6/8. Então 6/8 + 1/8 = 7/8.",
      },
      {
        tipo: "pintar",
        pergunta: "Pinta 3/8 da barra.",
        partes: 8,
        pintadas: 3,
        explicacao: "A barra tem 8 partes iguais; 3/8 são 3 dessas partes.",
      },
      {
        pergunta: "Este ângulo é…",
        figura: { tipo: "angulo", graus: 120 },
        opcoes: ["Agudo", "Reto", "Obtuso", "Raso"],
        certa: 2,
        explicacao: "Obtuso é maior que 90° e menor que 180°.",
      },
      {
        tipo: "angulo",
        pergunta: "Abre o ângulo até ele medir 135°.",
        graus: 135,
        tolerancia: 4,
        explicacao: "135° é um ângulo obtuso: está entre o ângulo reto (90°) e o raso (180°).",
      },
      {
        tipo: "numerica",
        pergunta: "Qual é a área deste triângulo?",
        figura: { tipo: "triangulo", base: 10, altura: 6 },
        resposta: 30,
        unidade: "cm²",
        explicacao: "Área = (base × altura) ÷ 2 = (10 × 6) ÷ 2 = 30.",
      },
      {
        tipo: "problema",
        pergunta: "Um campo de treino tem a forma de um retângulo.",
        figura: { tipo: "retangulo", largura: 8, altura: 5, unidade: "m" },
        partes: [
          { texto: "Qual é o perímetro?", resposta: 26, unidade: "m" },
          { texto: "Qual é a área?", resposta: 40, unidade: "m²" },
        ],
        explicacao: "Perímetro = 2 × (8 + 5) = 26 m. Área = 8 × 5 = 40 m².",
      },
      {
        tipo: "problema",
        pergunta: "O gráfico mostra os golos que a equipa marcou em 5 jogos.",
        figura: {
          tipo: "barras",
          titulo: "Golos por jogo",
          dados: [
            { nome: "J1", valor: 3 },
            { nome: "J2", valor: 5 },
            { nome: "J3", valor: 2 },
            { nome: "J4", valor: 6 },
            { nome: "J5", valor: 4 },
          ],
          max: 6,
        },
        partes: [
          { texto: "Quantos golos marcou ao todo?", resposta: 20 },
          { texto: "Qual é a média de golos por jogo?", resposta: 4 },
        ],
        explicacao: "3 + 5 + 2 + 6 + 4 = 20. A média é 20 ÷ 5 = 4.",
      },
      {
        pergunta: "Que ponto da reta representa o número −3?",
        figura: {
          tipo: "reta",
          min: -6,
          max: 3,
          pontos: [
            { letra: "A", valor: -5 },
            { letra: "B", valor: -3 },
            { letra: "C", valor: 1 },
            { letra: "D", valor: 3 },
          ],
        },
        opcoes: ["A", "B", "C", "D"],
        certa: 1,
        explicacao: "À esquerda do zero ficam os negativos: −3 está três marcas à esquerda de 0.",
      },
      {
        tipo: "numerica",
        pergunta: "3 bilhetes custam 12 €. Quanto custam 5 bilhetes?",
        resposta: 20,
        unidade: "€",
        explicacao: "Cada bilhete custa 12 ÷ 3 = 4 €. Então 5 × 4 = 20 €.",
      },
      {
        tipo: "numerica",
        pergunta: "Qual é 25% de 80?",
        resposta: 20,
        explicacao: "25% é um quarto: 80 ÷ 4 = 20.",
      },
      {
        tipo: "associar",
        pergunta: "Liga cada percentagem à fração correspondente.",
        pares: [["50%", "1/2"], ["25%", "1/4"], ["75%", "3/4"], ["10%", "1/10"]],
      },
      {
        tipo: "ordenar",
        pergunta: "Ordena estes números do menor para o maior.",
        itens: ["−10", "−7", "−2", "0", "5"],
        explicacao: "Nos negativos, quanto maior o número sem sinal, menor ele é: −10 < −7 < −2 < 0 < 5.",
      },
      {
        tipo: "vf",
        pergunta: "Verdadeiro ou falso?",
        afirmacoes: [
          { texto: "Um ângulo reto mede 90°.", verdadeira: true },
          { texto: "−7 é maior do que −2.", verdadeira: false },
          { texto: "25% é o mesmo que 1/4.", verdadeira: true },
          { texto: "A área de um retângulo calcula-se somando os lados.", verdadeira: false },
        ],
        explicacao: "−7 está mais à esquerda do que −2, por isso é menor. A área do retângulo é largura × altura.",
      },
    ],
  },
  {
    id: "revisao-mmc-fracoes",
    titulo: "m.m.c., m.d.c. e frações",
    disciplina: "Matemática",
    icone: "calc",
    cor: "#8fa8ff",
    perguntas: [
      {
        tipo: "numerica",
        pergunta: "A Maria faz pilates de 6 em 6 dias e osteopatia de 15 em 15 dias. Hoje fez as duas coisas. Daqui a quantos dias volta a fazer ambas no mesmo dia?",
        resposta: 30,
        unidade: "dias",
        explicacao: "Calcula o mínimo múltiplo comum: m.m.c.(6, 15) = 30.",
      },
      {
        tipo: "numerica",
        pergunta: "Numa quinta há 144 galinhas e 96 patos. Querem-se cercas só com uma espécie, todas com o mesmo número de animais, o maior possível e sem sobrar nenhum. Quantos animais terá cada cerca?",
        resposta: 48,
        unidade: "animais",
        explicacao: "Calcula o máximo divisor comum: m.d.c.(144, 96) = 48.",
      },
      {
        tipo: "numerica",
        pergunta: "Há 60 maçãs e 45 peras para colocar em cestos iguais, só com um tipo de fruta, com o maior número possível de frutas e sem sobrar nenhuma. Quantas frutas leva cada cesto?",
        resposta: 15,
        unidade: "frutas",
        explicacao: "m.d.c.(60, 45) = 15.",
      },
      {
        tipo: "numerica",
        pergunta: "Quanto é 5/8 de 24?",
        resposta: 15,
        explicacao: "24 ÷ 8 = 3 e 3 × 5 = 15.",
      },
      {
        tipo: "numerica",
        pergunta: "2/5 do dinheiro da Rita são 18 €. Quanto dinheiro tem a Rita?",
        resposta: 45,
        unidade: "€",
        explicacao: "2/5 são 18 €, então 1/5 são 9 €. Os 5/5 são 5 × 9 = 45 €.",
      },
      {
        tipo: "numerica",
        pergunta: "A Amália fez 3 kg de compota e vai pô-la em frascos de 1/4 kg. De quantos frascos precisa?",
        resposta: 12,
        unidade: "frascos",
        explicacao: "3 ÷ 1/4 = 3 × 4 = 12.",
      },
      {
        tipo: "problema",
        pergunta: "A Inês fez 24 queques. Ela e as amigas comeram 5/8 deles.",
        figura: { tipo: "fracao", partes: 8, pintadas: 5 },
        partes: [
          { texto: "Quantos queques comeram?", resposta: 15, unidade: "queques" },
          { texto: "Quantos queques sobraram?", resposta: 9, unidade: "queques" },
        ],
        explicacao: "5/8 de 24 = 15 queques comidos. Sobraram 24 − 15 = 9.",
      },
      {
        tipo: "texto",
        pergunta: "Os 9 queques que sobraram foram distribuídos igualmente pelos 3 filhos da Inês. Que fração do total (24) ficou para cada filho? Escreve a fração irredutível.",
        aceitar: ["1/8"],
        dica: "Por exemplo: 2/5",
        explicacao: "Cada filho ficou com 3 queques: 3/24 = 1/8.",
      },
      {
        tipo: "problema",
        pergunta: "Num saco há 27 berlindes. 1/3 são verdes e 4/9 são amarelos.",
        partes: [
          { texto: "Quantos berlindes são verdes?", resposta: 9 },
          { texto: "Quantos são amarelos?", resposta: 12 },
          { texto: "Quantos são vermelhos?", resposta: 6 },
        ],
        explicacao: "Verdes: 27 ÷ 3 = 9. Amarelos: 27 ÷ 9 × 4 = 12. Vermelhos: 27 − 9 − 12 = 6.",
      },
      {
        tipo: "texto",
        pergunta: "No mesmo saco, que fração dos berlindes é vermelha?",
        aceitar: ["2/9"],
        dica: "Por exemplo: 2/5",
        explicacao: "1/3 = 3/9, então 3/9 + 4/9 = 7/9. Os vermelhos são 9/9 − 7/9 = 2/9.",
      },
      {
        tipo: "texto",
        pergunta: "Quanto é 3/4 + 1/6? Escreve a fração.",
        aceitar: ["11/12"],
        dica: "Por exemplo: 2/5",
        explicacao: "Denominador comum 12: 9/12 + 2/12 = 11/12.",
      },
      {
        tipo: "texto",
        pergunta: "Calcula 2/3 × 9/10. Apresenta a fração irredutível.",
        aceitar: ["3/5"],
        dica: "Por exemplo: 2/5",
        explicacao: "18/30 simplifica-se dividindo por 6: 3/5.",
      },
      {
        tipo: "numerica",
        pergunta: "Quanto é 5/6 ÷ 5/12?",
        resposta: 2,
        explicacao: "Dividir é multiplicar pelo inverso: 5/6 × 12/5 = 60/30 = 2.",
      },
      {
        tipo: "completar",
        pergunta: "Compara as frações 7/10 e 3/4.",
        texto: "7/10 é ___ do que 3/4, porque 7/10 = 14/20 e 3/4 = ___.",
        lacunas: [
          { opcoes: ["menor", "maior", "igual"], certa: 0 },
          { opcoes: ["12/20", "15/20", "16/20"], certa: 1 },
        ],
        explicacao: "Com denominador 20: 14/20 e 15/20. 14/20 é menor.",
      },
    ],
  },
  {
    id: "portugues",
    titulo: "Gramática",
    disciplina: "Português",
    icone: "livro",
    cor: "#b79cff",
    perguntas: [
      {
        pergunta: "Em “O Tomás marcou um golo”, qual é o sujeito?",
        opcoes: ["marcou", "O Tomás", "um golo", "marcou um golo"],
        certa: 1,
        explicacao: "O sujeito é quem pratica a ação: quem marcou? O Tomás.",
      },
      {
        pergunta: "Em “A professora entregou os testes aos alunos”, qual é o complemento direto?",
        opcoes: ["A professora", "os testes", "aos alunos", "entregou"],
        certa: 1,
        explicacao: "Pergunta-se ao verbo: entregou o quê? Os testes.",
      },
      {
        pergunta: "“Ontem, eu joguei à bola.” Em que tempo está o verbo?",
        opcoes: ["Presente", "Pretérito perfeito", "Futuro", "Pretérito imperfeito"],
        certa: 1,
        explicacao: "A ação aconteceu e terminou no passado: pretérito perfeito.",
      },
      {
        pergunta: "Qual destas palavras é um adjetivo?",
        opcoes: ["correr", "rápido", "bola", "ontem"],
        certa: 1,
      },
      {
        tipo: "texto",
        pergunta: "Escreve o antónimo (contrário) de “generoso”.",
        aceitar: ["egoísta", "mesquinho", "forreta"],
      },
      {
        tipo: "texto",
        pergunta: "Escreve o plural de “pão”.",
        aceitar: ["pães"],
      },
      {
        tipo: "completar",
        pergunta: "Escolhe a forma certa do verbo jogar.",
        texto: "Ontem eu ___ à bola e amanhã eu ___ xadrez.",
        lacunas: [
          { opcoes: ["joguei", "jogo", "jogarei"], certa: 0 },
          { opcoes: ["jogava", "jogarei", "joguei"], certa: 1 },
        ],
        explicacao: "“Ontem” pede o pretérito perfeito (joguei); “amanhã” pede o futuro (jogarei).",
      },
      {
        tipo: "associar",
        pergunta: "Liga cada palavra à sua classe.",
        pares: [["rápido", "adjetivo"], ["correr", "verbo"], ["bola", "nome"], ["ontem", "advérbio"], ["nós", "pronome"]],
      },
      {
        tipo: "ordenar",
        pergunta: "Põe as palavras por ordem para formar uma frase.",
        itens: ["O", "Tomás", "marcou", "um", "golo"],
        dica: "Arrasta as palavras ou usa as setas.",
      },
      {
        tipo: "vf",
        pergunta: "Verdadeiro ou falso?",
        afirmacoes: [
          { texto: "“Corremos” está na 1.ª pessoa do plural.", verdadeira: true },
          { texto: "“Bonito” é um verbo.", verdadeira: false },
          { texto: "Em “Os meninos jogam”, o sujeito é “Os meninos”.", verdadeira: true },
        ],
      },
    ],
  },
  {
    id: "ciencias",
    titulo: "Corpo humano",
    disciplina: "Ciências Naturais",
    icone: "ciencia",
    cor: "#5fd6a0",
    perguntas: [
      {
        pergunta: "Onde começa a digestão?",
        opcoes: ["Estômago", "Boca", "Intestino delgado", "Esófago"],
        certa: 1,
        explicacao: "Começa na boca, com a mastigação e a saliva.",
      },
      {
        pergunta: "Onde é absorvida a maior parte dos nutrientes?",
        opcoes: ["Estômago", "Intestino grosso", "Intestino delgado", "Esófago"],
        certa: 2,
      },
      {
        pergunta: "Qual é o órgão que bombeia o sangue?",
        opcoes: ["Pulmão", "Coração", "Fígado", "Rim"],
        certa: 1,
      },
      {
        pergunta: "Onde se fazem as trocas de gases nos pulmões?",
        opcoes: ["Traqueia", "Brônquios", "Alvéolos pulmonares", "Laringe"],
        certa: 2,
      },
      {
        pergunta: "Qual é o gás que o nosso corpo aproveita quando respiramos?",
        opcoes: ["Dióxido de carbono", "Oxigénio", "Azoto", "Hidrogénio"],
        certa: 1,
      },
      {
        pergunta: "Qual é o órgão do sistema excretor que filtra o sangue?",
        opcoes: ["Rim", "Estômago", "Coração", "Pulmão"],
        certa: 0,
        explicacao: "Os rins filtram o sangue e produzem a urina.",
      },
      {
        tipo: "ordenar",
        pergunta: "Põe por ordem o caminho do alimento no sistema digestivo.",
        itens: ["Boca", "Esófago", "Estômago", "Intestino delgado", "Intestino grosso"],
      },
      {
        tipo: "associar",
        pergunta: "Liga cada órgão à sua função.",
        pares: [
          ["Coração", "Bombeia o sangue"],
          ["Pulmões", "Trocas de gases"],
          ["Rins", "Filtram o sangue"],
          ["Intestino delgado", "Absorve os nutrientes"],
        ],
      },
    ],
  },
  {
    id: "sistema-respiratorio",
    titulo: "Sistema respiratório",
    disciplina: "Ciências Naturais",
    icone: "ciencia",
    cor: "#7fd3e6",
    perguntas: [
      {
        pergunta: "A respiração celular permite…",
        opcoes: ["produzir oxigénio.", "consumir dióxido de carbono.", "fornecer energia aos nutrientes.", "extrair energia dos nutrientes."],
        certa: 3,
        explicacao: "Nas células, o oxigénio ajuda a extrair a energia dos nutrientes. Produz dióxido de carbono e água.",
      },
      {
        pergunta: "O que é a respiração externa?",
        opcoes: ["As trocas de gases entre os órgãos respiratórios (como os pulmões) e o sangue.", "A saída do ar pela boca.", "A produção de oxigénio nos pulmões.", "A transformação dos nutrientes em energia nas células."],
        certa: 0,
        explicacao: "A respiração celular é a que acontece dentro das células. A externa é a das trocas de gases nos pulmões.",
      },
      {
        pergunta: "Qual é o gás do ar que o organismo não utiliza, por ter a mesma percentagem no ar inspirado e no expirado?",
        opcoes: ["Dióxido de carbono", "Oxigénio", "Vapor de água", "Azoto"],
        certa: 3,
        explicacao: "O azoto não participa nas trocas gasosas dos pulmões.",
      },
      {
        pergunta: "Que gás está em maior percentagem no ar expirado do que no ar inspirado?",
        opcoes: ["Hélio", "Azoto", "Oxigénio", "Dióxido de carbono"],
        certa: 3,
        explicacao: "É produzido na respiração celular e expulso na expiração.",
      },
      {
        pergunta: "Qual é o percurso correto do ar, das fossas nasais até aos pulmões?",
        opcoes: ["Fossas nasais → traqueia → faringe → laringe → brônquios → alvéolos → bronquíolos", "Fossas nasais → laringe → faringe → traqueia → bronquíolos → brônquios → alvéolos", "Fossas nasais → faringe → laringe → traqueia → brônquios → bronquíolos → alvéolos", "Fossas nasais → faringe → traqueia → laringe → bronquíolos → brônquios → alvéolos"],
        certa: 2,
        explicacao: "Fossas nasais, faringe, laringe, traqueia, brônquios, bronquíolos e alvéolos pulmonares.",
      },
      {
        pergunta: "Durante a inspiração, o ar move-se para…",
        opcoes: ["o estômago.", "o coração.", "o exterior dos pulmões.", "o interior dos pulmões."],
        certa: 3,
      },
      {
        pergunta: "O que acontece ao diafragma na inspiração?",
        opcoes: ["Sobe, e os pulmões contraem-se.", "Sobe, e os pulmões dilatam-se.", "Fica parado.", "Desce, e os pulmões dilatam-se."],
        certa: 3,
        explicacao: "Na expiração é o contrário: o diafragma sobe e os pulmões contraem-se.",
      },
      {
        pergunta: "Qual é a principal função do sistema respiratório?",
        opcoes: ["Filtrar o sangue.", "Assegurar as trocas gasosas entre o ambiente e o sangue.", "Transformar os alimentos em nutrientes.", "Bombear o sangue para o corpo."],
        certa: 1,
        explicacao: "O sangue recebe oxigénio e liberta dióxido de carbono.",
      },
      {
        pergunta: "O que acontece nos alvéolos pulmonares?",
        opcoes: ["O oxigénio passa do sangue para o ar.", "O ar é aquecido e filtrado.", "Os nutrientes são absorvidos.", "O dióxido de carbono passa do sangue para o ar e o oxigénio passa do ar para o sangue."],
        certa: 3,
        explicacao: "Nos alvéolos também é libertado vapor de água.",
      },
      {
        pergunta: "Qual destes comportamentos ajuda a manter o sistema respiratório saudável?",
        opcoes: ["Fechar sempre as janelas.", "Frequentar ambientes fechados e poluídos.", "Tossir sem proteção.", "Não fumar e proteger-se do fumo do tabaco."],
        certa: 3,
        explicacao: "Lavar as mãos e manter os espaços limpos e ventilados também ajuda.",
      },
      {
        pergunta: "Qual é uma consequência do fumo do tabaco no sistema respiratório?",
        opcoes: ["Cáries dentárias", "Mais oxigénio no sangue", "Pulmões mais fortes", "Cancro de pulmão"],
        certa: 3,
        explicacao: "Também provoca dificuldades respiratórias.",
      },
      {
        pergunta: "Que órgãos respiratórios têm os peixes?",
        opcoes: ["Pele fina", "Traqueias", "Pulmões", "Brânquias"],
        certa: 3,
        explicacao: "Os insetos respiram por traqueias e os anfíbios também pela pele fina e permeável.",
      },
      {
        tipo: "associar",
        pergunta: "Observa o esquema e liga cada letra ao nome da estrutura.",
        figura: { tipo: "respiratorio" },
        pares: [
          ["A", "Fossas nasais"],
          ["B", "Traqueia"],
          ["C", "Brônquios"],
          ["D", "Pulmão"],
          ["E", "Alvéolos pulmonares"],
          ["F", "Diafragma"],
        ],
        explicacao: "O ar entra pelas fossas nasais, desce pela traqueia, passa pelos brônquios e chega aos alvéolos, nos pulmões.",
      },
      {
        tipo: "ordenar",
        pergunta: "Põe por ordem o caminho do ar quando respiramos (inspiração).",
        itens: ["Fossas nasais", "Faringe", "Laringe", "Traqueia", "Brônquios", "Alvéolos pulmonares"],
      },
    ],
  },
  {
    id: "sistema-digestivo",
    titulo: "Sistema digestivo humano",
    disciplina: "Ciências Naturais",
    icone: "ciencia",
    cor: "#e8a95f",
    perguntas: [
      {
        pergunta: "Qual é a função do sistema digestivo?",
        opcoes: ["Transformar os alimentos em nutrientes simples que as células possam utilizar.", "Eliminar a urina.", "Bombear o sangue.", "Trocar gases com o ambiente."],
        certa: 0,
        explicacao: "Esse processo chama-se digestão.",
      },
      {
        pergunta: "Qual é a ordem correta do tubo digestivo?",
        opcoes: ["Boca, faringe, esófago, estômago, intestino delgado, intestino grosso, ânus", "Boca, esófago, estômago, faringe, intestino delgado, reto, intestino grosso", "Boca, faringe, estômago, esófago, intestino grosso, intestino delgado, ânus", "Boca, esófago, faringe, estômago, intestino delgado, intestino grosso, ânus"],
        certa: 0,
        explicacao: "Boca, faringe, esófago, estômago, intestino delgado, intestino grosso, reto e ânus.",
      },
      {
        pergunta: "Qual é o papel dos dentes caninos?",
        opcoes: ["Cortar os alimentos.", "Produzir saliva.", "Perfurar e rasgar os alimentos.", "Triturar e esmagar os alimentos."],
        certa: 2,
        explicacao: "Os incisivos cortam e os molares trituram e esmagam.",
      },
      {
        pergunta: "A mastigação é uma transformação…",
        opcoes: ["feita só no estômago.", "química.", "mecânica.", "nenhuma das anteriores."],
        certa: 2,
        explicacao: "Os dentes cortam, rasgam e trituram os alimentos. A língua mistura-os com a saliva.",
      },
      {
        pergunta: "Em que alimento atua a saliva, digerindo-o?",
        opcoes: ["Água", "Amido", "Óleo", "Carne"],
        certa: 1,
        explicacao: "É a transformação química da insalivação.",
      },
      {
        pergunta: "O que faz o suco gástrico no estômago?",
        opcoes: ["Forma as fezes.", "Absorve a água.", "Produz a bílis.", "Transforma o bolo alimentar em quimo."],
        certa: 3,
        explicacao: "Os movimentos peristálticos misturam o bolo alimentar com o suco gástrico.",
      },
      {
        pergunta: "Que órgãos produzem sucos digestivos que atuam no duodeno?",
        opcoes: ["Faringe e esófago", "Fígado e pâncreas", "Reto e ânus", "Glândulas salivares e boca"],
        certa: 1,
        explicacao: "O pâncreas produz o suco pancreático e o fígado produz a bílis, que fica guardada na vesícula biliar.",
      },
      {
        pergunta: "Onde são absorvidos para o sangue os nutrientes simples?",
        opcoes: ["Na boca", "No esófago", "No intestino grosso", "No intestino delgado"],
        certa: 3,
      },
      {
        pergunta: "O que acontece no intestino grosso?",
        opcoes: ["Produz-se o suco gástrico.", "Absorve-se alguma água e sais minerais e formam-se as fezes.", "Trituram-se os alimentos.", "Digere-se o amido."],
        certa: 1,
        explicacao: "As fezes são expulsas pelo ânus.",
      },
      {
        pergunta: "O que são as cáries dentárias?",
        opcoes: ["Falta de saliva.", "Dentes a nascer.", "Destruição dos dentes causada pela ação de bactérias.", "Excesso de cálcio."],
        certa: 2,
        explicacao: "Evitam-se lavando os dentes após as refeições e indo regularmente ao dentista.",
      },
      {
        pergunta: "Qual destes é um método tradicional de conservação dos alimentos?",
        opcoes: ["Irradiação", "Embalagem a vácuo", "Fortificação", "Salga e secagem"],
        certa: 3,
        explicacao: "A irradiação e a embalagem a vácuo são métodos mais recentes.",
      },
      {
        pergunta: "Num rótulo alimentar, o que indica o prazo de validade?",
        opcoes: ["A data até à qual o produto mantém qualidade e segurança", "A lista de ingredientes", "O modo de conservação", "O valor energético (kcal)"],
        certa: 0,
        explicacao: "Os conservantes prolongam o prazo de validade, mas podem provocar alergias.",
      },
      {
        tipo: "associar",
        pergunta: "Observa o esquema e liga cada letra ao nome do órgão.",
        figura: { tipo: "digestivo" },
        pares: [
          ["A", "Boca"],
          ["B", "Esófago"],
          ["C", "Fígado"],
          ["D", "Estômago"],
          ["E", "Intestino delgado"],
          ["F", "Intestino grosso"],
        ],
      },
    ],
  },
  {
    id: "digestivo-animais",
    titulo: "Digestão nos animais",
    disciplina: "Ciências Naturais",
    icone: "ciencia",
    cor: "#a3d977",
    perguntas: [
      {
        pergunta: "Porque ingerem as aves granívoras pequenas pedras?",
        opcoes: ["Para ajudar a triturar os alimentos na moela, já que não têm dentes.", "Para decorar o ninho.", "Para produzir suco gástrico.", "Para amolecer as sementes."],
        certa: 0,
        explicacao: "A moela tritura os alimentos com a ajuda das pedras e dos movimentos peristálticos.",
      },
      {
        pergunta: "Qual é a função da moela, no sistema digestivo de uma ave?",
        opcoes: ["Amolecer as sementes e os grãos.", "Triturar os alimentos.", "Produzir suco gástrico.", "Absorver a água."],
        certa: 1,
      },
      {
        pergunta: "Onde são amolecidas as sementes e os grãos, numa ave?",
        opcoes: ["Na boca", "Na moela", "No papo", "No intestino"],
        certa: 2,
        explicacao: "O papo guarda e amolece o alimento.",
      },
      {
        pergunta: "Qual é a função do estômago glandular (proventrículo) de uma ave?",
        opcoes: ["Triturar as sementes.", "Absorver nutrientes.", "Produzir suco gástrico.", "Armazenar pedras."],
        certa: 2,
      },
      {
        pergunta: "Que compartimentos tem o estômago de um ruminante?",
        opcoes: ["Pança, barrete, folhoso e coalheira", "Duodeno, jejuno e íleo", "Papo, moela e proventrículo", "Esófago, faringe e laringe"],
        certa: 0,
        explicacao: "A coalheira é a parte que funciona como o estômago dos outros animais.",
      },
      {
        pergunta: "Porque é que o intestino dos ruminantes é mais comprido do que o dos omnívoros?",
        opcoes: ["Porque os alimentos vegetais são mais difíceis de digerir e precisam de mais tempo e superfície de absorção.", "Porque bebem muita água.", "Porque comem pouco.", "Porque têm mais dentes."],
        certa: 0,
        explicacao: "Os herbívoros têm intestinos longos para aproveitar os nutrientes dos vegetais.",
      },
      {
        pergunta: "Qual é a relação entre o sistema digestivo de um animal e o seu regime alimentar?",
        opcoes: ["Não há relação nenhuma.", "Só os carnívoros têm intestino.", "O sistema digestivo está adaptado ao tipo de alimentos que o animal come.", "Todos os animais têm o mesmo sistema digestivo."],
        certa: 2,
      },
      {
        tipo: "vf",
        pergunta: "Verdadeiro ou falso?",
        afirmacoes: [
          { texto: "Os carnívoros têm dentes caninos bem desenvolvidos.", verdadeira: true },
          { texto: "Os herbívoros costumam ter o intestino mais comprido do que os carnívoros.", verdadeira: true },
          { texto: "As aves têm dentes para mastigar os alimentos.", verdadeira: false },
        ],
        explicacao: "As aves não têm dentes: a moela é que tritura os alimentos.",
      },
    ],
  },
  {
    id: "descobrimentos",
    titulo: "Os Descobrimentos",
    disciplina: "História e Geografia",
    icone: "mapa",
    cor: "#ff7a7a",
    perguntas: [
      {
        pergunta: "Em que ano os portugueses conquistaram Ceuta?",
        opcoes: ["1385", "1415", "1498", "1500"],
        certa: 1,
      },
      {
        pergunta: "Quem dobrou o Cabo da Boa Esperança em 1488?",
        opcoes: ["Vasco da Gama", "Bartolomeu Dias", "Pedro Álvares Cabral", "Gil Eanes"],
        certa: 1,
      },
      {
        pergunta: "Quem chegou à Índia por mar em 1498?",
        opcoes: ["Pedro Álvares Cabral", "Bartolomeu Dias", "Vasco da Gama", "Fernão de Magalhães"],
        certa: 2,
      },
      {
        pergunta: "Quem chegou ao Brasil em 1500?",
        opcoes: ["Vasco da Gama", "Pedro Álvares Cabral", "Cristóvão Colombo", "Bartolomeu Dias"],
        certa: 1,
      },
      {
        pergunta: "Qual era o navio leve e rápido muito usado nas viagens dos Descobrimentos?",
        opcoes: ["Galé", "Caravela", "Jangada", "Trirreme"],
        certa: 1,
      },
      {
        tipo: "ordenar",
        pergunta: "Põe estes acontecimentos por ordem cronológica.",
        itens: [
          "Conquista de Ceuta (1415)",
          "Gil Eanes dobra o Cabo Bojador (1434)",
          "Bartolomeu Dias dobra o Cabo da Boa Esperança (1488)",
          "Vasco da Gama chega à Índia (1498)",
          "Pedro Álvares Cabral chega ao Brasil (1500)",
        ],
      },
      {
        tipo: "associar",
        pergunta: "Liga cada navegador ao seu feito.",
        pares: [
          ["Gil Eanes", "Dobrou o Cabo Bojador"],
          ["Bartolomeu Dias", "Dobrou o Cabo da Boa Esperança"],
          ["Vasco da Gama", "Chegou à Índia por mar"],
          ["Pedro Álvares Cabral", "Chegou ao Brasil"],
        ],
      },
      {
        tipo: "vf",
        pergunta: "Verdadeiro ou falso?",
        afirmacoes: [
          { texto: "A caravela foi um navio muito usado nos Descobrimentos.", verdadeira: true },
          { texto: "Ceuta foi conquistada em 1498.", verdadeira: false },
          { texto: "O Cabo Bojador foi dobrado por Gil Eanes.", verdadeira: true },
        ],
      },
    ],
  },
  {
    id: "ingles",
    titulo: "Grammar and vocabulary",
    disciplina: "Inglês",
    icone: "ingles",
    cor: "#ff8fcf",
    perguntas: [
      {
        pergunta: "I ___ eleven years old.",
        opcoes: ["is", "am", "are", "have"],
        certa: 1,
        explicacao: "Em inglês diz-se “I am eleven years old”, nunca “I have eleven years”.",
      },
      {
        pergunta: "She ___ chess every Saturday.",
        opcoes: ["play", "plays", "playing", "played"],
        certa: 1,
        explicacao: "Com he/she/it, no presente, o verbo leva -s: she plays.",
      },
      {
        pergunta: "What is the plural of “child”?",
        opcoes: ["childs", "childrens", "children", "childes"],
        certa: 2,
        explicacao: "É um plural irregular: child → children.",
      },
      {
        pergunta: "There ___ two books on the table.",
        opcoes: ["is", "are", "am", "be"],
        certa: 1,
      },
      {
        pergunta: "What is the past of “go”?",
        opcoes: ["goed", "went", "gone", "going"],
        certa: 1,
        explicacao: "“Go” é irregular: go → went.",
      },
      {
        pergunta: "What is the opposite of “big”?",
        opcoes: ["tall", "small", "fast", "old"],
        certa: 1,
      },
      {
        tipo: "texto",
        pergunta: "Write the past tense of “go”.",
        aceitar: ["went"],
        dica: "Write the word",
      },
      {
        tipo: "completar",
        pergunta: "Choose the correct words.",
        texto: "My brother ___ to school by bus, but I ___ to school on foot.",
        lacunas: [
          { opcoes: ["go", "goes", "going"], certa: 1 },
          { opcoes: ["go", "goes", "going"], certa: 0 },
        ],
        explicacao: "He/she/it leva -s no presente (goes); com I usa-se go.",
      },
      {
        tipo: "ordenar",
        pergunta: "Put the words in order to make a sentence.",
        itens: ["I", "like", "playing", "chess", "with", "my", "friends"],
        dica: "Drag the words or use the arrows.",
      },
      {
        tipo: "associar",
        pergunta: "Match the English word with the Portuguese word.",
        pares: [
          ["homework", "trabalho de casa"],
          ["school bag", "mochila"],
          ["ruler", "régua"],
          ["Monday", "segunda-feira"],
          ["football", "futebol"],
        ],
      },
      {
        tipo: "vf",
        pergunta: "True or false?",
        afirmacoes: [
          { texto: "“They are friends” is correct.", verdadeira: true },
          { texto: "“He have a dog” is correct.", verdadeira: false },
          { texto: "The plural of “box” is “boxes”.", verdadeira: true },
        ],
      },
    ],
  },
  {
    id: "xadrez",
    titulo: "Xadrez: o básico",
    disciplina: "Xadrez",
    icone: "xadrez",
    cor: "#ffb454",
    perguntas: [
      { pergunta: "Quantos pontos vale, em geral, a Dama?", opcoes: ["3", "5", "9", "10"], certa: 2 },
      { pergunta: "Qual peça se move em “L”?", opcoes: ["Bispo", "Torre", "Cavalo", "Peão"], certa: 2 },
      {
        pergunta: "Como se chama quando o Rei não tem como escapar?",
        opcoes: ["Afogamento", "Xeque-mate", "Roque", "Promoção"],
        certa: 1,
      },
      { pergunta: "Em que direção o Bispo se move?", opcoes: ["Em linha reta", "Em diagonal", "Em L", "Só 1 casa"], certa: 1 },
      {
        tipo: "associar",
        pergunta: "Liga cada peça à forma como se move.",
        pares: [
          ["Torre", "Em linha reta (horizontal e vertical)"],
          ["Bispo", "Em diagonal"],
          ["Cavalo", "Em L"],
          ["Dama", "Em qualquer direção, quantas casas quiser"],
        ],
      },
      {
        tipo: "tabuleiro",
        pergunta: "Clica em todas as casas para onde o cavalo branco se pode mover.",
        fen: "8/8/8/8/4N3/8/8/8 w",
        certas: ["d6", "f6", "c5", "g5", "c3", "g3", "d2", "f2"],
        explicacao: "O cavalo anda em L: duas casas numa direção e uma para o lado. São 8 casas possíveis.",
      },
      {
        tipo: "tabuleiro",
        pergunta: "Clica nas casas para onde o bispo branco se pode mover. Repara no peão!",
        fen: "8/8/8/8/8/4P3/8/2B5 w",
        certas: ["b2", "a3", "d2"],
        explicacao: "O bispo anda em diagonal, mas não pode passar por cima das suas próprias peças: o peão em e3 bloqueia o caminho.",
      },
      {
        tipo: "tabuleiro",
        pergunta: "As brancas jogam e dão xeque-mate numa jogada. Clica na casa para onde vai a torre.",
        fen: "6k1/5ppp/8/8/8/8/8/R5K1 w",
        certas: ["a8"],
        explicacao: "Torre para a8: o rei preto está preso pelos seus próprios peões e não tem como escapar. É o “mate do corredor”.",
      },
      {
        tipo: "vf",
        pergunta: "Verdadeiro ou falso?",
        afirmacoes: [
          { texto: "A Dama vale mais do que a Torre.", verdadeira: true },
          { texto: "O peão pode andar para trás.", verdadeira: false },
          { texto: "O cavalo pode saltar por cima de outras peças.", verdadeira: true },
        ],
      },
    ],
  },
];

// Calendário do Google (o mesmo que aparece em /calendario)
export const calendarioGoogle = {
  id: "de9cc48fc3481bd47c36c8cba80464175e89936587b79c4664551e1d779947e6@group.calendar.google.com",
  fuso: "Europe/Lisbon",
};
