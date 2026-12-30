export interface MistakePair {
  id: string;
  topic: string;
  mistakeTitle: string;
  mistakeText: string;
  rightTitle: string;
  rightText: string;
}

export type PromptCategory =
  | 'Criar do zero'
  | 'Corrigir um erro'
  | 'Entender o código';

export interface PromptTemplate {
  id: string;
  category: PromptCategory;
  title: string;
  whenToUse: string;
  text: string;
}

export const MISTAKE_PAIRS: MistakePair[] = [
  {
    id: 'one-shot',
    topic: 'Tamanho do pedido',
    mistakeTitle: 'Pedir o aplicativo inteiro de uma vez',
    mistakeText:
      'Escrever um prompt gigante misturando login, pagamentos, gráficos e modo escuro logo na primeira mensagem costuma gerar vários Bugs difíceis de desembaraçar.',
    rightTitle: 'Construir em fatias pequenas',
    rightText:
      'Peça primeiro a tela principal funcionando com dados de exemplo. Depois que o básico estiver ótimo, peça uma melhoria por vez em novas mensagens.',
  },
  {
    id: 'console-fear',
    topic: 'Mensagens de erro',
    mistakeTitle: 'Fechar a tela ao ver texto vermelho no Console',
    mistakeText:
      'Quem está começando costuma achar que estragou tudo quando aparecem linhas técnicas em inglês e acaba desistindo ou apagando o projeto inteiro.',
    rightTitle: 'Copiar o aviso e perguntar o motivo',
    rightText:
      'O Console é apenas um mensageiro. Copie o texto completo do erro, diga qual botão você clicou antes de ele aparecer e peça para a IA corrigir sem quebrar o resto.',
  },
  {
    id: 'visual-vague',
    topic: 'Aparência do app',
    mistakeTitle: 'Escrever apenas "faça ficar bonito"',
    mistakeText:
      'Beleza é subjetiva: sem pistas sobre cores, espaço e clima visual, a IA entrega telas genéricas e cheias de informação desnecessária.',
    rightTitle: 'Dar referências concretas de estilo',
    rightText:
      'Diga algo como: "fundo claro, letras fáceis de ler, botões em azul-indigo, bastante espaço em branco e funcionamento simples no celular".',
  },
  {
    id: 'blind-accept',
    topic: 'Aprendizado real',
    mistakeTitle: 'Aceitar tudo sem entender o que mudou',
    mistakeText:
      'Quando você nunca pergunta por que a IA adicionou novas Libs ou mexeu em vários arquivos, fica difícil recuperar o controle quando algo sai do esperado.',
    rightTitle: 'Pedir resumos em português simples',
    rightText:
      'Finalize pedidos importantes dizendo: "Depois de alterar, me explique em 3 frases simples o que você mudou e como posso testar."',
  },
  {
    id: 'no-backup',
    topic: 'Segurança do projeto',
    mistakeTitle: 'Trabalhar horas sem salvar uma versão boa',
    mistakeText:
      'Fazer muitas tentativas em cima de um app que já estava funcionando pode apagar uma parte que você adorou sem jeito fácil de desfazer.',
    rightTitle: 'Guardar pontos de salvamento',
    rightText:
      'Sempre que concluir uma etapa legal, salve uma versão no seu Repositório do GitHub ou duplique o projeto antes de testar uma mudança arriscada.',
  },
  {
    id: 'unstructured-data',
    topic: 'Organização de exemplos',
    mistakeTitle: 'Colar informações bagunçadas no pedido',
    mistakeText:
      'Enviar listas soltas sem títulos ou separadores faz a IA adivinhar o que é nome, data ou categoria — e gastar mais Tokens tentando se corrigir.',
    rightTitle: 'Usar listas simples e exemplos claros',
    rightText:
      'Organize seu pedido usando Markdown (títulos e tópicos com traço). Se seu app tiver cadastros, mostre um pequeno exemplo em JSON para a IA seguir exatamente aquele modelo.',
  },
];

export const PROMPT_CATEGORIES: readonly PromptCategory[] = [
  'Criar do zero',
  'Corrigir um erro',
  'Entender o código',
] as const;

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'zero-basic-app',
    category: 'Criar do zero',
    title: 'Primeiro aplicativo simples (completo e claro)',
    whenToUse: 'Quando você quer tirar uma ideia enxuta do papel sem complicação.',
    text: `Quero criar um aplicativo web simples em português do Brasil para [descreva seu objetivo, ex.: organizar minha lista de compras do mercado].

Público e uso:
- Quem vai usar: [ex.: eu mesmo, no celular e no computador].
- Problema que resolve: [ex.: não esquecer itens e saber quanto já marquei].

Visual desejado:
- Estilo limpo, fundo claro, letras fáceis de ler e bastante espaço entre os elementos.
- Cor principal: [ex.: azul-indigo ou verde-esmeralda].

Funções essenciais (somente estas por enquanto):
1. [ex.: Adicionar um item digitando o nome e clicando em um botão]
2. [ex.: Marcar ou desmarcar o item como concluído]
3. [ex.: Remover itens que eu não preciso mais]

Antes de começar, me mostre em tópicos curtos o que você vai construir. Não adicione login nem banco de dados por enquanto.`,
  },
  {
    id: 'zero-mvp-plan',
    category: 'Criar do zero',
    title: 'Planejar antes de gerar a primeira tela',
    whenToUse: 'Ótimo quando sua ideia ainda está um pouco nebulosa.',
    text: `Tenho uma ideia de aplicativo e sou iniciante (estou aprendendo Vibe Coding).
Minha ideia é: [explique em 2 ou 3 frases].

Não gere código ainda. Por favor:
1. Me ajude a reduzir essa ideia para uma primeira versão bem simples (que caiba em uma tela).
2. Liste até 3 funções essenciais para começar.
3. Me faça 3 perguntas rápidas para deixar o resultado com a minha cara.`,
  },
  {
    id: 'fix-with-error',
    category: 'Corrigir um erro',
    title: 'Corrigir erro usando mensagem do console',
    whenToUse: 'Quando a tela ficou em branco ou algum botão parou de responder.',
    text: `Encontrei um problema no meu aplicativo e preciso da sua ajuda para resolver sem estragar o que já funciona.

O que eu estava fazendo:
- Cliquei em: [descreva a ação, ex.: botão "Salvar tarefa"].
- O que eu esperava que acontecesse: [ex.: a tarefa aparecer na lista].
- O que aconteceu de verdade: [ex.: nada aconteceu e apareceu um erro em vermelho].

Mensagem que copiei do console:
"[cole aqui a mensagem de erro exatamente como apareceu]"

Por favor:
1. Explique em 1 ou 2 frases simples o que causou o erro.
2. Faça apenas a correção necessária para resolver esse problema.
3. Me diga como testar se funcionou.`,
  },
  {
    id: 'fix-visual-bug',
    category: 'Corrigir um erro',
    title: 'Ajustar layout quebrado no celular ou tela menor',
    whenToUse: 'Quando textos ficam cortados, apertados ou fora do lugar.',
    text: `Na tela de [celular / notebook pequeno], encontrei este problema visual: [ex.: os botões do topo estão cortando na lateral direita].

Por favor, ajuste apenas o espaçamento e a adaptação da tela para que tudo caiba confortavelmente em telas menores, sem mudar as cores nem remover nenhuma função que já está funcionando. Depois, resuma em 2 frases o que foi ajustado.`,
  },
  {
    id: 'explain-like-10',
    category: 'Entender o código',
    title: 'Explicar como se fosse para uma criança de 10 anos',
    whenToUse: 'Quando você quer entender de verdade como uma parte do app funciona.',
    text: `Sou iniciante e ainda não entendo termos técnicos de programação.
Explique o trecho abaixo (ou como essa parte do meu aplicativo funciona) como se estivesse ensinando uma criança de 10 anos:

- Use uma analogia do dia a dia.
- Evite palavras difíceis; se precisar citar algum termo técnico, explique o significado logo em seguida.
- Resuma em no máximo 5 frases curtas.

Trecho ou dúvida:
[cole aqui o código ou escreva: "como os dados estão sendo salvos neste app?"]`,
  },
  {
    id: 'explain-before-change',
    category: 'Entender o código',
    title: 'Revisar uma mudança antes de aceitar',
    whenToUse: 'Quando a IA sugeriu várias alterações e você quer segurança antes de continuar.',
    text: `Antes de aplicarmos mais mudanças, faça um resumo em português simples do que você acabou de fazer no meu aplicativo:

1. O que mudou para quem usa a tela?
2. Você adicionou alguma ferramenta ou biblioteca nova? Se sim, por quê?
3. Existe algum risco dessa mudança atrapalhar o que já estava funcionando?`,
  },
];
