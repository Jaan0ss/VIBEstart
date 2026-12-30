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
  description: string;
  url: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

export const GUIDE_INTRO = {
  eyebrow: 'Guia prático para quem está começando do zero',
  title: 'Crie seu primeiro aplicativo conversando com a inteligência artificial',
  paragraphs: [
    'Você não precisa decorar comandos complicados nem passar anos estudando para tirar uma ideia do papel. No Vibe Coding, o seu papel principal é saber explicar o que você deseja resolver, testar o resultado com olhar crítico e pedir ajustes passo a passo.',
    'A inteligência artificial lê cada frase que você escreve em unidades chamadas tokens e transforma seu pedido em páginas reais feitas com HTML, CSS e JavaScript. Se quiser entender qualquer palavra com pontilhado abaixo, basta passar o mouse para ler uma explicação rápida — ou clicar para abrir um guia completo fora daqui.',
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
    idealFor: 'Testar ideias rápido direto no navegador',
    description:
      'Permite descrever um aplicativo em português, ver a tela montada em poucos instantes e iterar conversando com a IA sem instalar programas no computador.',
    url: 'https://aistudio.google.com/',
  },
  {
    name: 'Lovable',
    idealFor: 'Visual caprichado com pouco esforço',
    description:
      'Muito procurada por iniciantes que desejam criar sites e painéis elegantes rapidamente usando prompts curtos e ajustes visuais.',
    url: 'https://lovable.dev/',
  },
  {
    name: 'Bolt',
    idealFor: 'Protótipos completos na nuvem',
    description:
      'Roda todo o ambiente do projeto direto na aba do navegador, facilitando experimentar ideias novas e publicar um link de teste em minutos.',
    url: 'https://bolt.new/',
  },
  {
    name: 'Cursor',
    idealFor: 'Quem quer dar o próximo passo no computador',
    description:
      'Um editor de arquivos com IA integrada que ajuda a revisar, editar e entender projetos maiores quando você já se sentir confortável.',
    url: 'https://www.cursor.com/',
  },
];

export const FIRST_APP_CHECKLIST: ChecklistItem[] = [
  {
    id: 'idea',
    label: 'Anotei uma ideia pequena que cabe em uma tela',
    hint: 'Ex.: lista de compras, sorteador de nomes ou controlador de hábitos.',
  },
  {
    id: 'tool',
    label: 'Escolhi uma ferramenta online para começar',
    hint: 'Google AI Studio, Lovable ou Bolt já funcionam sem instalação.',
  },
  {
    id: 'prompt',
    label: 'Escrevi meu primeiro prompt com contexto, visual e funções',
    hint: 'Use os modelos prontos da aba Dicas & Prompts se quiser economizar tempo.',
  },
  {
    id: 'test',
    label: 'Testei cada botão e corrigi pelo menos um detalhe',
    hint: 'Se aparecer algum aviso em vermelho, copie e peça ajuda para a IA.',
  },
  {
    id: 'deploy',
    label: 'Publiquei um link ou salvei uma cópia de segurança',
    hint: 'Compartilhe com alguém de confiança para receber a primeira impressão.',
  },
];
