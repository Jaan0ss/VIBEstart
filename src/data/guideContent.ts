export interface GuideStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  tip?: string;
}

export interface ToolOption {
  name: string;
  idealFor: string;
  projectTypes: string;
  accessNote: string;
  description: string;
  url: string;
}

export const GUIDE_INTRO = {
  eyebrow: 'Guia prático para quem está começando do zero',
  title: 'Crie seu primeiro aplicativo conversando com a inteligência artificial',
  paragraphs: [
    'Você não precisa decorar comandos complicados nem passar anos estudando para tirar uma ideia do papel. No Vibe Coding, o seu papel principal é saber explicar o que você deseja resolver, testar o resultado com olhar crítico e pedir ajustes passo a passo.',
    'A inteligência artificial lê cada frase que você escreve em unidades chamadas tokens e transforma seu pedido em páginas reais feitas com HTML, CSS e JavaScript.',
  ],
};

export const GUIDE_STEPS: GuideStep[] = [
  {
    number: '01',
    title: 'Tenha uma ideia simples',
    summary: 'Comece com algo pequeno que você realmente usaria hoje.',
    details:
      'Em vez de tentar construir uma rede social inteira no primeiro dia, escolha um desafio enxuto: uma lista de tarefas da semana, uma calculadora de gastos do mercado ou um gerador de frases para redes sociais. Ideias pequenas ficam prontas mais rápido e dão confiança para o próximo passo.',
    tip: 'Pergunta de ouro: qual tarefa chata do seu dia caberia em uma única tela simples?',
  },
  {
    number: '02',
    title: 'Escolha sua ferramenta',
    summary: 'Use um ambiente que já mostra o aplicativo nascendo ao vivo.',
    details:
      'Ferramentas modernas permitem digitar o pedido de um lado e ver o resultado funcionando do outro, sem precisar instalar nada pesado. Algumas já entregam tudo pronto em um Framework organizado com React para montar telas rápidas; outras deixam você rodar uma versão de teste no seu próprio Localhost.',
    tip: 'Para o primeiro teste, prefira ferramentas que abrem direto no navegador.',
  },
  {
    number: '03',
    title: 'Escreva um bom Prompt',
    summary: 'Conte o contexto, o visual desejado e as funções principais.',
    details:
      'Um bom Prompt não precisa ser cheio de palavras difíceis. Diga quem vai usar o aplicativo, quais cores ou estilo visual você prefere e liste 2 ou 3 ações essenciais. Quando precisar deixar a explicação bem arrumada, você pode usar Markdown (com traços para listas) e até pedir para a IA organizar informações no formato JSON. Se o seu app mostrar apenas telas, ele foca no Frontend; se precisar salvar dados em nuvem ou conversar com outros serviços via API, ele também terá um Backend.',
    tip: 'Sempre que a IA perguntar algo ou sugerir libs extras, pergunte em poucas palavras para que aquela biblioteca serve.',
  },
  {
    number: '04',
    title: 'Teste e converse com a IA',
    summary: 'Clique em tudo, ache o que quebrou e peça correções com calma.',
    details:
      'É completamente normal aparecer um Bug no caminho. Quando um botão não funcionar, abra o Console do navegador, copie a mensagem de erro e cole de volta para a IA explicando o que você clicou. Esse ciclo de testar e ajustar é o coração do processo — e funciona tanto para apps da web quanto para pequenos programas feitos em Python ou até em projetos antigos escritos na linguagem C.',
    tip: 'Dica extra: corrija um problema por vez em vez de mandar cinco pedidos misturados na mesma mensagem.',
  },
  {
    number: '05',
    title: 'Coloque no ar e salve seu trabalho',
    summary: 'Faça o Deploy para gerar um link e guarde tudo em segurança.',
    details:
      'Quando o aplicativo estiver funcionando do jeito que você imaginou, é hora do Deploy: publicar o projeto para receber um link que pode ser aberto no celular de amigos ou colegas. Também vale salvar uma cópia organizada em um Repositório dentro do GitHub, garantindo um histórico seguro para continuar melhorando seu app depois sem medo de perder nada.',
    tip: 'Mostre o link para uma pessoa próxima e observe onde ela clica primeiro — isso revela melhorias óbvias.',
  },
];

export const TOOL_OPTIONS: ToolOption[] = [
  {
    name: 'Google AI Studio',
    idealFor: 'Testar ideias rápido no navegador',
    projectTypes: 'Calculadoras, listas, organizadores pessoais, guias interativos e apps de uma tela.',
    accessNote: 'Gratuita no navegador',
    description:
      'Descreva seu aplicativo em português, veja a tela funcionando em poucos instantes e faça ajustes conversando com a IA sem instalar nada.',
    url: 'https://aistudio.google.com/',
  },
  {
    name: 'Lovable',
    idealFor: 'Visual caprichado com pouco esforço',
    projectTypes: 'Páginas de apresentação, portfólios, catálogos simples e painéis com foco em aparência.',
    accessNote: 'Plano gratuito limitado',
    description:
      'Indicada quando o visual pronto pesa mais no projeto e você quer editar detalhes de layout com pedidos curtos.',
    url: 'https://lovable.dev/',
  },
  {
    name: 'Bolt',
    idealFor: 'Protótipos completos na nuvem',
    projectTypes: 'Aplicativos com várias abas, formulários e testes rápidos antes de publicar.',
    accessNote: 'Plano gratuito no navegador',
    description:
      'Roda todo o ambiente do projeto direto na aba do navegador, facilitando experimentar fluxos completos e gerar links de prévia.',
    url: 'https://bolt.new/',
  },
  {
    name: 'Cursor',
    idealFor: 'Evoluir projetos maiores no computador',
    projectTypes: 'Sistemas com vários arquivos, integrações personalizadas e projetos que já cresceram.',
    accessNote: 'Editor instalável (versão gratuita limitada)',
    description:
      'Faz mais sentido depois dos primeiros testes online, quando você quiser controlar cada pasta e arquivo diretamente no computador.',
    url: 'https://www.cursor.com/',
  },
];
