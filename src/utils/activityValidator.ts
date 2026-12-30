export type ValidationStatus = 'good' | 'improve' | 'vague';

export interface RecommendedTool {
  name: string;
  url: string;
  isFreeFriendly: boolean;
}

export interface ValidationFeedback {
  status: ValidationStatus;
  headline: string;
  message: string;
  tips: string[];
  recommendedTool?: RecommendedTool;
}

export interface PromptPillars {
  hasContext: boolean;
  hasVisual: boolean;
  hasFeatures: boolean;
}

export const FREE_PRIMARY_TOOL: RecommendedTool = {
  name: 'Google AI Studio',
  url: 'https://aistudio.google.com/',
  isFreeFriendly: true,
};

const BOLT_TOOL: RecommendedTool = {
  name: 'Bolt',
  url: 'https://bolt.new/',
  isFreeFriendly: true,
};

const LOVABLE_TOOL: RecommendedTool = {
  name: 'Lovable',
  url: 'https://lovable.dev/',
  isFreeFriendly: true,
};

const CURSOR_TOOL: RecommendedTool = {
  name: 'Cursor',
  url: 'https://www.cursor.com/',
  isFreeFriendly: false,
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function includesAny(haystack: string, keywords: string[]): boolean {
  return keywords.some((kw) => haystack.includes(normalize(kw)));
}

/** Etapa 01: Valida se a ideia é pequena, clara e viável para começar */
export function validateIdea(input: string): ValidationFeedback {
  const clean = normalize(input);
  const words = clean.split(/\s+/).filter(Boolean);

  if (clean.length < 12 || words.length < 3) {
    return {
      status: 'vague',
      headline: 'Ainda está vago demais para virar um app',
      message:
        'Com poucas palavras a IA vai precisar adivinhar o que você quer. Conte em uma frase o que o app faz e qual problema do seu dia ele ajuda a resolver.',
      tips: [
        'Exemplo bom: "Uma lista de compras de mercado onde posso marcar o que já coloquei no carrinho."',
        'Tente responder: quem vai usar e para quê?',
      ],
    };
  }

  const tooBigTerms = [
    'rede social',
    'instagram',
    'uber',
    'ifood',
    'netflix',
    'marketplace',
    'e-commerce completo',
    'ecommerce completo',
    'sistema de pagamento',
    'banco digital',
    'jogo 3d',
    'whatsapp',
    'erp',
    'sistema completo',
  ];

  if (includesAny(clean, tooBigTerms)) {
    return {
      status: 'improve',
      headline: 'Ótima ambição, mas grande demais para o primeiro dia',
      message:
        'Projetos enormes têm dezenas de telas e costumam gerar frustração logo no começo. Escolha apenas uma fatia pequena dessa ideia que funcione sozinha em uma tela.',
      tips: [
        'Se pensou em um "delivery", comece só com um cardápio simples que calcula o total do pedido.',
        'Se pensou em uma "rede social", comece com um mural local de notas rápidas.',
      ],
    };
  }

  const actionTerms = [
    'lista',
    'organizar',
    'controlar',
    'calcular',
    'calculadora',
    'sorteador',
    'sortear',
    'gerador',
    'gerar',
    'lembrete',
    'anotar',
    'notas',
    'agenda',
    'timer',
    'cronometro',
    'quiz',
    'gastos',
    'compras',
    'habitos',
    'agua',
    'receita',
    'estudo',
    'tarefas',
    'planejar',
    'acompanhar',
    'marcar',
    'converter',
    'conversor',
    'salvar',
    'diario',
    'meta',
    'orcamento',
    'tempo',
  ];

  const hasConcreteGoal = includesAny(clean, actionTerms);

  if (!hasConcreteGoal && words.length < 8) {
    return {
      status: 'improve',
      headline: 'Quase lá — deixe o objetivo mais concreto',
      message:
        'Você já deu o primeiro passo! Agora inclua um verbo ou função principal para ficar bem claro o que a pessoa vai fazer na tela.',
      tips: [
        'Diga o que o usuário digita, clica ou acompanha nesse app.',
        'Exemplo: "Um controlador de água diária que soma cada copo que eu bebo."',
      ],
    };
  }

  return {
    status: 'good',
    headline: 'Excelente ideia para começar!',
    message:
      'Seu objetivo está enxuto, fácil de entender e perfeito para caber em uma única tela. Agora você já pode levar essa ideia para a Etapa 02 ou testar um rascunho gratuito no Google AI Studio.',
    tips: [
      'Guarde essa frase — ela vai virar o coração do seu primeiro prompt.',
    ],
    recommendedTool: FREE_PRIMARY_TOOL,
  };
}

/** Etapa 02: Valida escolha de ferramenta + justificativa prática */
export function validateToolChoice(
  selectedTool: string,
  reason: string
): ValidationFeedback {
  const clean = normalize(reason);
  const words = clean.split(/\s+/).filter(Boolean);

  if (!selectedTool) {
    return {
      status: 'vague',
      headline: 'Escolha uma ferramenta acima primeiro',
      message:
        'Clique em uma das opções (para começar sem gastar nada, recomendamos o Google AI Studio) e depois explique rapidamente por que ela combina com você.',
      tips: ['Você pode mudar de ferramenta depois quando se sentir mais confortável.'],
    };
  }

  const weakAnswers = ['nao sei', 'tanto faz', 'qualquer uma', 'nada', 'teste', 'ok', 'sim'];
  const isWeak =
    clean.length < 12 ||
    words.length < 3 ||
    weakAnswers.some((item) => clean === item);

  if (isWeak) {
    return {
      status: 'improve',
      headline: `Você selecionou ${selectedTool} — conte o motivo`,
      message:
        'Escrever uma frase curta sobre o porquê da escolha ajuda você a pensar no seu fluxo de trabalho (por exemplo: rodar direto no navegador, ser gratuito ou testar no celular).',
      tips: [
        'Exemplo: "Vou usar o Google AI Studio porque funciona grátis direto no navegador sem instalar nada."',
      ],
    };
  }

  const toolMap: Record<string, RecommendedTool> = {
    'Google AI Studio': FREE_PRIMARY_TOOL,
    Bolt: BOLT_TOOL,
    Lovable: LOVABLE_TOOL,
    Cursor: CURSOR_TOOL,
  };

  const chosen = toolMap[selectedTool] ?? FREE_PRIMARY_TOOL;

  return {
    status: 'good',
    headline: `Boa escolha: ${selectedTool}`,
    message:
      selectedTool === 'Google AI Studio'
        ? 'Ótima decisão para começar! Ele permite experimentar prompts em português gratuitamente direto no navegador, sem precisar instalar nada.'
        : `Legal! ${selectedTool} funciona muito bem. Se quiser uma alternativa gratuita e rápida para comparar seu primeiro teste, o Google AI Studio também está disponível logo abaixo.`,
    tips: [
      chosen.isFreeFriendly
        ? 'Dica: crie uma conta gratuita e mantenha o projeto aberto enquanto faz a Etapa 03.'
        : 'Dica: se preferir começar sem instalar nada e de forma gratuita, experimente primeiro no Google AI Studio.',
    ],
    recommendedTool: chosen,
  };
}

/** Analisa em tempo real os 3 pilares de um bom prompt */
export function analyzePromptPillars(input: string): PromptPillars {
  const clean = normalize(input);

  const hasContext = includesAny(clean, [
    'quero criar',
    'crie',
    'app',
    'aplicativo',
    'site',
    'pagina',
    'para ',
    'ajudar',
    'uso',
    'celular',
    'computador',
    'iniciante',
    'lista',
    'compras',
    'tarefas',
    'gastos',
    'financas',
    'estudo',
    'habitos',
    'receitas',
    'clientes',
    'rotina',
    'diario',
    'meta',
    'agua',
  ]);

  const hasVisual = includesAny(clean, [
    'cor',
    'cores',
    'azul',
    'verde',
    'indigo',
    'esmeralda',
    'roxo',
    'vermelho',
    'preto',
    'branco',
    'cinza',
    'claro',
    'escuro',
    'minimalista',
    'limpo',
    'moderno',
    'simples',
    'letra',
    'fonte',
    'espaco',
    'legivel',
    'visual',
    'design',
    'estilo',
    'tela',
    'cartao',
    'card',
  ]);

  const hasFeatures = includesAny(clean, [
    'botao',
    'adicionar',
    'incluir',
    'remover',
    'apagar',
    'excluir',
    'editar',
    'marcar',
    'desmarcar',
    'concluido',
    'filtrar',
    'buscar',
    'pesquisar',
    'calcular',
    'somar',
    'copiar',
    'salvar',
    'contador',
    'cronometro',
    'sortear',
    'gerar',
    'exibir',
    'mostrar',
    'lista',
    'campo',
    'digitar',
  ]);

  return { hasContext, hasVisual, hasFeatures };
}

/** Etapa 03: Valida a qualidade do primeiro prompt */
export function validatePromptText(input: string): ValidationFeedback {
  const clean = normalize(input);
  const words = clean.split(/\s+/).filter(Boolean);
  const pillars = analyzePromptPillars(input);
  const score =
    Number(pillars.hasContext) +
    Number(pillars.hasVisual) +
    Number(pillars.hasFeatures);

  const superVague =
    clean.length < 25 ||
    words.length < 6 ||
    ['faca um app bonito', 'crie um site bonito', 'faca bonito'].some((v) =>
      clean === v
    );

  if (superVague || score === 0) {
    return {
      status: 'vague',
      headline: 'Seu prompt ainda está muito vago',
      message:
        'A IA não consegue ler sua mente: dizer apenas o nome ou "faça bonito" gera resultados genéricos. Complete os 3 pilares: o que o app faz, como deve parecer e quais ações terá.',
      tips: [
        'Contexto: "Quero criar um app para organizar minhas tarefas da semana."',
        'Visual: "Fundo claro, cores em azul e letras fáceis de ler."',
        'Funções: "Quero adicionar tarefas, marcar como feitas e apagar."',
      ],
    };
  }

  if (score < 3 || words.length < 12) {
    const missing: string[] = [];
    if (!pillars.hasContext) missing.push('para que serve ou quem vai usar (Contexto)');
    if (!pillars.hasVisual) missing.push('cores, fundo claro/escuro ou estilo (Visual)');
    if (!pillars.hasFeatures) missing.push('o que a pessoa pode clicar ou fazer (Funções)');

    return {
      status: 'improve',
      headline: 'Bom começo — faltam poucos detalhes para brilhar',
      message:
        missing.length > 0
          ? `Seu pedido já tem uma boa direção! Para deixar o resultado bem mais próximo do que você imagina, adicione: ${missing.join(', ')}.`
          : 'Tente detalhar um pouco mais (pelo menos 12 palavras) para a IA não precisar adivinhar as funções principais.',
      tips: [
        'Não tenha medo de escrever como se estivesse explicando para um amigo.',
      ],
    };
  }

  return {
    status: 'good',
    headline: 'Prompt claro e pronto para virar app!',
    message:
      'Você incluiu contexto, estilo visual e funções concretas. Esse é exatamente o tipo de pedido que gera ótimos resultados de primeira! Teste agora de graça no Google AI Studio.',
    tips: [
      'Depois que a primeira tela aparecer, peça uma melhoria pequena de cada vez.',
    ],
    recommendedTool: FREE_PRIMARY_TOOL,
  };
}

/** Etapa 04: Valida pedido de correção usando erro do console */
export function validateBugFixPrompt(input: string): ValidationFeedback {
  const clean = normalize(input);
  const words = clean.split(/\s+/).filter(Boolean);

  if (clean.length < 20 || words.length < 5) {
    return {
      status: 'vague',
      headline: 'Pedido de correção muito curto',
      message:
        'Dizer só "não funcionou" ou "arruma" deixa a IA perdida. Conte qual botão você clicou, cole a mensagem de erro e diga o que esperava acontecer.',
      tips: [
        'Use o botão "Colar erro de exemplo" logo acima para praticar mais rápido.',
      ],
    };
  }

  const mentionsAction = includesAny(clean, [
    'cliquei',
    'clicar',
    'apertei',
    'digitei',
    'abri',
    'tentei',
    'botao',
    'salvar',
    'adicionar',
    'enviar',
    'esperava',
    'aconteceu',
  ]);

  const mentionsError = includesAny(clean, [
    'typeerror',
    'undefined',
    'erro',
    'error',
    'console',
    'vermelho',
    'mensagem',
    'aviso',
    'quebrou',
    'trava',
    'parou',
    'cannot read',
  ]);

  const mentionsCare = includesAny(clean, [
    'sem quebrar',
    'sem estragar',
    'apenas',
    'so ',
    'somente',
    'resto',
    'testar',
    'explique',
    'causou',
    'nao mude',
    'mantenha',
  ]);

  if (!mentionsAction || !mentionsError) {
    const missing: string[] = [];
    if (!mentionsAction) missing.push('qual ação/botão você tentou usar');
    if (!mentionsError) missing.push('o texto do erro copiado do console');
    return {
      status: 'improve',
      headline: 'Quase lá — dê mais pistas para a IA',
      message: `Ótima iniciativa! Para uma correção certeira, inclua também: ${missing.join(' e ')}.`,
      tips: [
        'Dica de ouro: adicione "corrija apenas isso sem estragar o resto" no final.',
      ],
    };
  }

  return {
    status: 'good',
    headline: 'Pedido de correção nota 10!',
    message: mentionsCare
      ? 'Você descreveu o clique, incluiu o erro e ainda pediu cuidado para não mexer no que já funciona. Esse é o segredo para resolver bugs sem dor de cabeça!'
      : 'Você deu contexto e colou a pista do erro — isso já resolve a maioria dos problemas! Na próxima vez, vale acrescentar "corrija apenas esse ponto sem quebrar o resto".',
    tips: [
      'Quando praticar em um projeto real, você pode testar esse ciclo gratuitamente no Google AI Studio ou no Bolt.',
    ],
    recommendedTool: FREE_PRIMARY_TOOL,
  };
}

/** Etapa 05: Valida plano de publicação e cópia de segurança */
export function validatePublishPlan(input: string): ValidationFeedback {
  const clean = normalize(input);
  const words = clean.split(/\s+/).filter(Boolean);

  if (clean.length < 18 || words.length < 4) {
    return {
      status: 'vague',
      headline: 'Conte um pouquinho mais sobre como vai compartilhar',
      message:
        'Escreva o nome (ou tema) do seu app, uma frase sobre o que ele faz e onde pretende salvá-lo ou mostrar para alguém.',
      tips: [
        'Exemplo: "Vou chamar de Lista Fácil, publicar um link no Google AI Studio, salvar no GitHub e mandar para minha irmã testar no celular."',
      ],
    };
  }

  const mentionsSaveOrShare = includesAny(clean, [
    'github',
    'repositorio',
    'link',
    'publicar',
    'deploy',
    'compartilhar',
    'mandar',
    'enviar',
    'amigo',
    'familia',
    'colega',
    'celular',
    'copia',
    'backup',
    'salvar',
    'nuvem',
    'google ai studio',
    'bolt',
    'lovable',
    'testar',
  ]);

  if (!mentionsSaveOrShare) {
    return {
      status: 'improve',
      headline: 'Boa descrição — falta só definir onde salvar ou compartilhar',
      message:
        'Diga se vai gerar um link público, guardar uma cópia em um repositório no GitHub ou enviar para alguém testar primeiro.',
      tips: ['Compartilhar com 1 pessoa próxima já traz ótimas ideias de melhoria!'],
    };
  }

  return {
    status: 'good',
    headline: 'Plano completo — hora de colocar a mão na massa!',
    message:
      'Você percorreu todo o ciclo do zero até a publicação com clareza. Agora abra uma ferramenta gratuita, cole seu prompt da Etapa 03 e veja sua ideia ganhar vida de verdade!',
    tips: ['Volte aqui quando quiser testar uma ideia nova ou usar os modelos da aba Dicas & Prompts.'],
    recommendedTool: FREE_PRIMARY_TOOL,
  };
}
