export type ResourceGroupId = 'youtube' | 'cursos' | 'documentacoes';

export interface ExternalResource {
  id: string;
  title: string;
  provider: string;
  format: string;
  description: string;
  url: string;
  level: 'Iniciante' | 'Base de apoio';
}

export interface ResourceGroup {
  id: ResourceGroupId;
  title: string;
  subtitle: string;
  items: ExternalResource[];
}

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    id: 'youtube',
    title: 'Canais do YouTube em Português',
    subtitle: 'Vídeos leves para entender tecnologia no seu ritmo, sem linguagem intimidadora.',
    items: [
      {
        id: 'curso-em-video-yt',
        title: 'Curso em Vídeo (Gustavo Guanabara)',
        provider: 'YouTube',
        format: 'Videoaulas gratuitas',
        description:
          'Um dos professores mais acolhedores do Brasil para quem nunca viu nada de lógica, HTML, CSS ou Python na vida.',
        url: 'https://www.youtube.com/@cursoemvideo',
        level: 'Iniciante',
      },
      {
        id: 'codigo-fonte-tv',
        title: 'Código Fonte TV (Dicionário do Programador)',
        provider: 'YouTube',
        format: 'Explicações curtas',
        description:
          'A série "Dicionário do Programador" traduz palavras como API, JSON, Deploy e Framework em vídeos rápidos e divertidos.',
        url: 'https://www.youtube.com/@codigofontetv',
        level: 'Iniciante',
      },
      {
        id: 'filipe-deschamps',
        title: 'Filipe Deschamps',
        provider: 'YouTube',
        format: 'Conceitos e visão geral',
        description:
          'Explica novidades de inteligência artificial, como a internet funciona e bons hábitos para quem está entrando na área.',
        url: 'https://www.youtube.com/@FilipeDeschamps',
        level: 'Base de apoio',
      },
      {
        id: 'rafaballerini',
        title: 'Rafaella Ballerini',
        provider: 'YouTube',
        format: 'Guias práticos',
        description:
          'Ótimos vídeos didáticos sobre GitHub, criação de páginas simples e como dar os primeiros passos sem se perder.',
        url: 'https://www.youtube.com/@rafaellaballerini',
        level: 'Iniciante',
      },
    ],
  },
  {
    id: 'cursos',
    title: 'Cursos Gratuitos de Lógica e Web',
    subtitle: 'Trilhas estruturadas para entender o raciocínio por trás dos aplicativos que você cria com IA.',
    items: [
      {
        id: 'curso-em-video-site',
        title: 'Algoritmo e Lógica de Programação',
        provider: 'Curso em Vídeo',
        format: 'Curso gratuito com exercícios',
        description:
          'Ensina como pensar passo a passo como um programa pensa, antes mesmo de escolher qualquer linguagem.',
        url: 'https://www.cursoemvideo.com/curso/curso-de-algoritmo/',
        level: 'Iniciante',
      },
      {
        id: 'freecodecamp-pt',
        title: 'freeCodeCamp em Português',
        provider: 'freeCodeCamp',
        format: 'Prática interativa no navegador',
        description:
          'Lições curtinhas onde você lê uma explicação simples e já testa na tela — ótimo para perder o medo de HTML e CSS.',
        url: 'https://www.freecodecamp.org/portuguese/',
        level: 'Iniciante',
      },
      {
        id: 'ev-bradesco',
        title: 'Escola Virtual — Introdução à Tecnologia',
        provider: 'Fundação Bradesco',
        format: 'Cursos gratuitos online',
        description:
          'Oferece trilhas gratuitas de lógica, fundamentos de TI e linguagens de forma bem organizada e em português.',
        url: 'https://www.ev.org.br/areas-de-interesse/programacao',
        level: 'Iniciante',
      },
      {
        id: 'khan-computing',
        title: 'Computação e Programação Básica',
        provider: 'Khan Academy PT-BR',
        format: 'Aulas guiadas e interativas',
        description:
          'Explica fundamentos de páginas web e desenho com instruções passo a passo, ideal para aprender brincando.',
        url: 'https://pt.khanacademy.org/computing',
        level: 'Iniciante',
      },
    ],
  },
  {
    id: 'documentacoes',
    title: 'Documentações e Leituras Amigáveis',
    subtitle: 'Fontes oficiais traduzidas para consultar sempre que uma dúvida bater.',
    items: [
      {
        id: 'mdn-learn',
        title: 'Aprendendo Desenvolvimento Web',
        provider: 'MDN Web Docs PT-BR',
        format: 'Guia de consulta',
        description:
          'A referência mais confiável da internet para entender HTML, CSS, JavaScript e JSON em português claro.',
        url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development',
        level: 'Base de apoio',
      },
      {
        id: 'react-docs',
        title: 'Guia Oficial do React',
        provider: 'React Docs PT-BR',
        format: 'Tutorial visual',
        description:
          'Explica com exemplos interativos como aplicativos modernos são divididos em blocos reutilizáveis.',
        url: 'https://pt-br.react.dev/learn',
        level: 'Base de apoio',
      },
      {
        id: 'github-docs',
        title: 'Primeiros Passos no GitHub',
        provider: 'GitHub Docs PT-BR',
        format: 'Manual ilustrado',
        description:
          'Mostra sem complicação como criar seu primeiro repositório, salvar versões e escrever textos em Markdown.',
        url: 'https://docs.github.com/pt/get-started',
        level: 'Iniciante',
      },
      {
        id: 'alura-artigos',
        title: 'Artigos de Programação e IA',
        provider: 'Alura',
        format: 'Leitura rápida',
        description:
          'Centenas de textos diretos em português sobre prompts, APIs, tokens, bibliotecas e boas práticas para iniciantes.',
        url: 'https://www.alura.com.br/artigos',
        level: 'Iniciante',
      },
    ],
  },
];
