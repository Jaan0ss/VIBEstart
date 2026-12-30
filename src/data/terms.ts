export type TermCategory =
  | 'Conceitos Básicos'
  | 'Linguagens & Libs'
  | 'Ferramentas & Web'
  | 'Erros & Testes';

export interface GlossaryTerm {
  id: string;
  term: string;
  /** Formas extras aceitas pelo detector automático de texto */
  aliases?: string[];
  /** Exige diferenciação entre maiúsculas e minúsculas (útil para siglas curtas) */
  caseSensitive?: boolean;
  category: TermCategory;
  /** Explicação ultracurta (1–2 frases) em linguagem simples, exibida no tooltip */
  shortDefinition: string;
  /** Analogia do cotidiano exibida no Dicionário ("É tipo...") */
  analogy: string;
  /** Link externo em português para aprofundamento */
  externalUrl: string;
  /** Nome curto da fonte externa */
  sourceName: string;
}

export const TERM_CATEGORIES: readonly TermCategory[] = [
  'Conceitos Básicos',
  'Linguagens & Libs',
  'Ferramentas & Web',
  'Erros & Testes',
] as const;

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'vibe-coding',
    term: 'Vibe Coding',
    category: 'Conceitos Básicos',
    shortDefinition:
      'Forma de criar sites e aplicativos conversando com uma inteligência artificial em português comum, descrevendo o resultado que você quer em vez de escrever código linha por linha.',
    analogy:
      'É tipo ser o arquiteto de uma casa: você explica como quer cada cômodo e o estilo, enquanto a IA atua como a equipe que levanta as paredes.',
    externalUrl: 'https://pt.wikipedia.org/wiki/Vibe_coding',
    sourceName: 'Wikipedia PT',
  },
  {
    id: 'prompt',
    term: 'Prompt',
    aliases: ['prompts'],
    category: 'Conceitos Básicos',
    shortDefinition:
      'É o pedido ou instrução que você digita para a inteligência artificial. Quanto mais claro e direto for o pedido, melhor fica o resultado criado por ela.',
    analogy:
      'É tipo o pedido que você faz em um restaurante: dizer "quero algo gostoso" é vago, mas pedir "arroz soltinho, bife acebolado e salada sem tomate" traz exatamente o que você imagina.',
    externalUrl: 'https://www.alura.com.br/artigos/engenharia-prompt',
    sourceName: 'Alura',
  },
  {
    id: 'token',
    term: 'Token',
    aliases: ['tokens'],
    category: 'Conceitos Básicos',
    shortDefinition:
      'Pedaço de palavra ou símbolo que a inteligência artificial usa para ler e escrever textos. Os limites de uso das ferramentas geralmente são medidos nessa unidade.',
    analogy:
      'É tipo peças de um quebra-cabeça de frases: a IA conta quantas peças entraram na sua pergunta e quantas ela usou para montar a resposta.',
    externalUrl: 'https://www.alura.com.br/artigos/o-que-sao-tokens',
    sourceName: 'Alura',
  },
  {
    id: 'frontend',
    term: 'Frontend',
    aliases: ['front-end'],
    category: 'Conceitos Básicos',
    shortDefinition:
      'Tudo o que você consegue ver e clicar na tela de um site ou aplicativo: cores, textos, botões, menus e imagens.',
    analogy:
      'É tipo o salão de um restaurante, onde ficam as mesas, a decoração, a iluminação e o cardápio que o cliente segura na mão.',
    externalUrl: 'https://www.alura.com.br/artigos/o-que-e-front-end-e-back-end',
    sourceName: 'Alura',
  },
  {
    id: 'backend',
    term: 'Backend',
    aliases: ['back-end'],
    category: 'Conceitos Básicos',
    shortDefinition:
      'A parte invisível que roda nos bastidores de um aplicativo, cuidando de guardar informações, conferir senhas e fazer cálculos antes de devolver a resposta para a tela.',
    analogy:
      'É tipo a cozinha de um restaurante: o cliente não vê o fogão nem a despensa, mas é lá dentro que o prato é preparado e conferido.',
    externalUrl: 'https://www.alura.com.br/artigos/o-que-e-front-end-e-back-end',
    sourceName: 'Alura',
  },
  {
    id: 'api',
    term: 'API',
    aliases: ['APIs'],
    caseSensitive: true,
    category: 'Conceitos Básicos',
    shortDefinition:
      'Uma ponte de comunicação que permite que dois programas diferentes troquem informações com segurança e rapidez.',
    analogy:
      'É tipo o garçom do restaurante: ele anota seu pedido na mesa, leva até a cozinha e depois volta trazendo exatamente o prato pronto.',
    externalUrl: 'https://www.alura.com.br/artigos/api',
    sourceName: 'Alura',
  },
  {
    id: 'json',
    term: 'JSON',
    caseSensitive: true,
    category: 'Conceitos Básicos',
    shortDefinition:
      'Um jeito organizado de escrever dados em texto puro usando pares de nome e valor, fácil tanto para pessoas quanto para programas lerem.',
    analogy:
      'É tipo uma ficha cadastral bem arrumada onde cada linha tem uma etiqueta clara: "Nome: Ana", "Cidade: Recife".',
    externalUrl: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/JSON',
    sourceName: 'MDN Web Docs PT-BR',
  },
  {
    id: 'markdown',
    term: 'Markdown',
    category: 'Conceitos Básicos',
    shortDefinition:
      'Uma forma simples de dar formato a textos (como títulos, listas e negrito) usando apenas símbolos comuns do teclado, como asteriscos e traços.',
    analogy:
      'É tipo fazer anotações rápidas em um caderno sublinhando títulos com caneta, só que no computador isso vira um texto bonito automaticamente.',
    externalUrl: 'https://docs.github.com/pt/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
    sourceName: 'GitHub Docs PT-BR',
  },
  {
    id: 'html',
    term: 'HTML',
    caseSensitive: true,
    category: 'Linguagens & Libs',
    shortDefinition:
      'A base de praticamente qualquer página da internet. Ele define o que é título, parágrafo, imagem, link ou botão.',
    analogy:
      'É tipo o esqueleto e as paredes de uma casa: define onde fica cada porta, janela e cômodo antes de escolher a tinta.',
    externalUrl: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Structuring_content',
    sourceName: 'MDN Web Docs PT-BR',
  },
  {
    id: 'css',
    term: 'CSS',
    caseSensitive: true,
    category: 'Linguagens & Libs',
    shortDefinition:
      'O responsável pela aparência de um site: cores, tamanho das letras, espaçamento, bordas e adaptação para a tela do celular.',
    analogy:
      'É tipo a pintura, o papel de parede e a decoração que transformam a casa construída em um ambiente agradável.',
    externalUrl: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Styling_basics',
    sourceName: 'MDN Web Docs PT-BR',
  },
  {
    id: 'javascript',
    term: 'JavaScript',
    category: 'Linguagens & Libs',
    shortDefinition:
      'A linguagem que dá movimento e reação às páginas da web, fazendo botões responderem ao clique, buscas filtrarem resultados e formulários funcionarem.',
    analogy:
      'É tipo a parte elétrica e os interruptores da casa: você aperta o botão na parede e a luz acende na hora.',
    externalUrl: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting',
    sourceName: 'MDN Web Docs PT-BR',
  },
  {
    id: 'react',
    term: 'React',
    category: 'Linguagens & Libs',
    shortDefinition:
      'Ferramenta muito usada para construir telas modernas dividindo o aplicativo em peças pequenas e fáceis de reaproveitar.',
    analogy:
      'É tipo montar uma maquete com blocos de encaixar: você cria uma peça "botão" ou "cartão" uma vez e repete onde precisar.',
    externalUrl: 'https://pt-br.react.dev/learn',
    sourceName: 'React Docs PT-BR',
  },
  {
    id: 'framework',
    term: 'Framework',
    aliases: ['frameworks'],
    category: 'Linguagens & Libs',
    shortDefinition:
      'Um conjunto de regras e ferramentas já montadas que ajuda a criar aplicativos mais rápido, sem precisar inventar tudo do zero.',
    analogy:
      'É tipo uma massa de bolo semipronta: os ingredientes base já vêm medidos para você focar no sabor e na cobertura.',
    externalUrl: 'https://www.alura.com.br/artigos/framework-o-que-e',
    sourceName: 'Alura',
  },
  {
    id: 'libs',
    term: 'Libs',
    aliases: ['lib', 'bibliotecas', 'biblioteca'],
    category: 'Linguagens & Libs',
    shortDefinition:
      'Abreviação de bibliotecas: pacotes prontos feitos por outras pessoas que adicionam funções úteis ao seu app, como ícones, gráficos ou calendários.',
    analogy:
      'É tipo pegar uma caixa de ferramentas emprestada para pendurar um quadro, em vez de fabricar seu próprio martelo.',
    externalUrl: 'https://www.alura.com.br/artigos/biblioteca-vs-framework',
    sourceName: 'Alura',
  },
  {
    id: 'python',
    term: 'Python',
    category: 'Linguagens & Libs',
    shortDefinition:
      'Uma linguagem de programação famosa por ter uma leitura muito parecida com frases em inglês, muito usada em inteligência artificial, automações e análise de dados.',
    analogy:
      'É tipo uma receita escrita com passos curtos e claros, fácil de entender mesmo na primeira leitura.',
    externalUrl: 'https://www.alura.com.br/artigos/python',
    sourceName: 'Alura',
  },
  {
    id: 'c-lang',
    term: 'C',
    aliases: ['linguagem C'],
    caseSensitive: true,
    category: 'Linguagens & Libs',
    shortDefinition:
      'Uma linguagem clássica e muito rápida que serve de alicerce para sistemas operacionais, videogames e aparelhos eletrônicos. Você raramente começa por ela no Vibe Coding, mas vale conhecer o nome.',
    analogy:
      'É tipo o motor de um carro: fica escondido, exige mais cuidado para mexer, mas é superpotente e deu origem a muitos outros modelos.',
    externalUrl: 'https://pt.wikipedia.org/wiki/C_(linguagem_de_programa%C3%A7%C3%A3o)',
    sourceName: 'Wikipedia PT',
  },
  {
    id: 'repositorio',
    term: 'Repositório',
    aliases: ['repositórios'],
    category: 'Ferramentas & Web',
    shortDefinition:
      'A pasta principal onde ficam guardados todos os arquivos e o histórico de mudanças do seu projeto, permitindo voltar atrás se algo der errado.',
    analogy:
      'É tipo um arquivo mágico que tira uma foto do seu caderno toda vez que você termina um capítulo, deixando você desfazer erros com calma.',
    externalUrl: 'https://docs.github.com/pt/repositories/creating-and-managing-repositories/about-repositories',
    sourceName: 'GitHub Docs PT-BR',
  },
  {
    id: 'github',
    term: 'GitHub',
    category: 'Ferramentas & Web',
    shortDefinition:
      'Plataforma online onde pessoas e equipes guardam seus projetos na nuvem, fazem cópias de segurança e compartilham o trabalho com o mundo.',
    analogy:
      'É tipo um Google Drive pensado especialmente para arquivos de aplicativos, com linha do tempo de cada alteração feita.',
    externalUrl: 'https://docs.github.com/pt/get-started/start-your-journey/about-github-and-git',
    sourceName: 'GitHub Docs PT-BR',
  },
  {
    id: 'deploy',
    term: 'Deploy',
    category: 'Ferramentas & Web',
    shortDefinition:
      'O ato de publicar seu aplicativo na internet para que qualquer pessoa possa abri-lo por um link no celular ou no computador.',
    analogy:
      'É tipo abrir as portas de uma loja nova para o público depois de terminar a arrumação lá dentro.',
    externalUrl: 'https://www.alura.com.br/artigos/deploy',
    sourceName: 'Alura',
  },
  {
    id: 'localhost',
    term: 'Localhost',
    category: 'Ferramentas & Web',
    shortDefinition:
      'Um endereço de teste que só funciona no seu próprio computador, usado para ver e mexer no seu aplicativo antes de publicá-lo para outras pessoas.',
    analogy:
      'É tipo ensaiar uma peça de teatro na sala da sua casa antes da estreia oficial no palco.',
    externalUrl: 'https://pt.wikipedia.org/wiki/Localhost',
    sourceName: 'Wikipedia PT',
  },
  {
    id: 'bug',
    term: 'Bug',
    aliases: ['bugs'],
    category: 'Erros & Testes',
    shortDefinition:
      'Qualquer falha, botão que não responde ou comportamento inesperado em um aplicativo. Todo projeto tem falhas no começo — faz parte do processo.',
    analogy:
      'É tipo um erro de digitação em uma receita que faz você colocar sal no lugar do açúcar: fácil de consertar depois que você encontra onde está.',
    externalUrl: 'https://pt.wikipedia.org/wiki/Bug',
    sourceName: 'Wikipedia PT',
  },
  {
    id: 'console',
    term: 'Console',
    category: 'Erros & Testes',
    shortDefinition:
      'Uma janelinha discreta do navegador onde o aplicativo deixa avisos e mensagens em vermelho explicando exatamente onde algo não saiu como esperado.',
    analogy:
      'É tipo o painel do carro que acende uma luzinha avisando se falta água ou combustível — ele não briga com você, só ajuda a descobrir o motivo.',
    externalUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Console',
    sourceName: 'MDN Web Docs PT-BR',
  },
];

export const TERMS_BY_ID: Record<string, GlossaryTerm> = GLOSSARY_TERMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, GlossaryTerm>
);
