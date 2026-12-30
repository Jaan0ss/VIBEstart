import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  RotateCcw,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  analyzePromptPillars,
  FREE_PRIMARY_TOOL,
  validateBugFixPrompt,
  validateIdea,
  validatePromptText,
  validatePublishPlan,
  validateToolChoice,
  ValidationFeedback,
} from '../utils/activityValidator';
import {
  playCompleteAllSound,
  playSelectSound,
  playSuccessSound,
  playToggleSound,
  playTryAgainSound,
} from '../utils/soundEffects';

type StageId = 'idea' | 'tool' | 'prompt' | 'bug' | 'publish';

interface LabState {
  answers: Record<StageId, string>;
  selectedTool: string;
  feedbacks: Partial<Record<StageId, ValidationFeedback>>;
  completed: Partial<Record<StageId, boolean>>;
}

interface StageMeta {
  id: StageId;
  number: string;
  shortLabel: string;
  title: string;
  shortDesc: string;
}

const STAGES: readonly StageMeta[] = [
  {
    id: 'idea',
    number: '01',
    shortLabel: 'Ideia',
    title: 'Uma ideia pequena que cabe em uma tela',
    shortDesc: 'Defina um objetivo enxuto antes de abrir a ferramenta.',
  },
  {
    id: 'tool',
    number: '02',
    shortLabel: 'Ferramenta',
    title: 'Escolha sua ferramenta gratuita',
    shortDesc: 'Selecione onde vai testar direto no navegador.',
  },
  {
    id: 'prompt',
    number: '03',
    shortLabel: 'Prompt',
    title: 'Escreva seu primeiro Prompt',
    shortDesc: 'Junte contexto, visual e funções em um pedido claro.',
  },
  {
    id: 'bug',
    number: '04',
    shortLabel: 'Correção',
    title: 'Simule a correção de um erro',
    shortDesc: 'Relate um aviso do console sem quebrar o resto.',
  },
  {
    id: 'publish',
    number: '05',
    shortLabel: 'Publicar',
    title: 'Prepare para publicar e salvar',
    shortDesc: 'Planeje o link de teste e a cópia segura.',
  },
] as const;

const IDEA_INSPIRATIONS = [
  {
    label: 'Lista de mercado',
    text: 'Uma lista de compras de mercado onde posso digitar itens, marcar o que já coloquei no carrinho e apagar o que não preciso.',
  },
  {
    label: 'Controle de água',
    text: 'Um controlador simples de água diária que soma cada copo que eu bebo e mostra quanto falta para minha meta.',
  },
  {
    label: 'Sorteador de filmes',
    text: 'Um sorteador de filmes para a família escolher o que assistir no fim de semana sem perder tempo discutindo.',
  },
];

const TOOL_CHOICES = [
  {
    name: 'Google AI Studio',
    tag: 'Gratuita · Recomendada',
    note: 'Abre no navegador e deixa testar prompts em português na hora.',
  },
  {
    name: 'Bolt',
    tag: 'Plano gratuito',
    note: 'Cria e mostra o aplicativo rodando lado a lado no navegador.',
  },
  {
    name: 'Lovable',
    tag: 'Plano gratuito limitado',
    note: 'Ótima para montar telas elegantes com pedidos curtos.',
  },
  {
    name: 'Cursor',
    tag: 'Editor no computador',
    note: 'Mais indicado depois, quando quiser mexer em arquivos locais.',
  },
];

const EXAMPLE_PROMPT =
  'Quero criar um app web simples para organizar minha lista de compras no celular. Visual limpo com fundo claro, detalhes em azul-indigo e letras fáceis de ler. Quero um campo para digitar o item, botão para adicionar, opção para marcar como comprado e botão para remover.';

const SIMULATED_CONSOLE_ERROR =
  "TypeError: Cannot read properties of undefined (reading 'add')";

const EXAMPLE_BUG_FIX =
  'Cliquei no botão "Adicionar item" esperando que ele entrasse na lista, mas nada aconteceu e apareceu este erro no console: "TypeError: Cannot read properties of undefined (reading \'add\')". Corrija apenas esse ponto sem quebrar o restante e me diga como testar.';

const EXAMPLE_PUBLISH_PLAN =
  'Vou chamar meu app de Mercado Fácil, que organiza compras em uma tela simples. Vou publicar um link gratuito pelo Google AI Studio, guardar uma cópia no GitHub e mandar para minha irmã testar no celular.';

const LAB_STORAGE_KEY = 'vibestart_first_app_lab_v1';
const SOUND_STORAGE_KEY = 'vibestart_sound_enabled_v1';

const EMPTY_STATE: LabState = {
  answers: { idea: '', tool: '', prompt: '', bug: '', publish: '' },
  selectedTool: 'Google AI Studio',
  feedbacks: {},
  completed: {},
};

function loadLabState(): LabState {
  try {
    const raw = window.localStorage.getItem(LAB_STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<LabState>;
    return {
      answers: { ...EMPTY_STATE.answers, ...(parsed.answers ?? {}) },
      selectedTool: parsed.selectedTool || 'Google AI Studio',
      feedbacks: parsed.feedbacks ?? {},
      completed: parsed.completed ?? {},
    };
  } catch {
    return EMPTY_STATE;
  }
}

function loadSoundPreference(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === 'false') return false;
  } catch {
    // Ignora erro de armazenamento
  }
  return true;
}

async function copyText(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback abaixo
    }
  }
  try {
    const el = document.createElement('textarea');
    el.value = value;
    el.style.position = 'fixed';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -32 : 32,
    opacity: 0,
  }),
};

export function FirstAppLab() {
  const [state, setState] = useState<LabState>(loadLabState);
  const [activeStage, setActiveStage] = useState<StageId | null>(null);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(loadSoundPreference);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de armazenamento
    }
  }, [state]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignora erro de armazenamento
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (!activeStage) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        playToggleSound(soundEnabled, false);
        setActiveStage(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStage, soundEnabled]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const completedCount = STAGES.filter((s) => state.completed[s.id]).length;
  const allCompleted = completedCount === STAGES.length;
  const promptPillars = analyzePromptPillars(state.answers.prompt);

  const activeIndex = activeStage
    ? STAGES.findIndex((s) => s.id === activeStage)
    : -1;
  const currentStageMeta = activeIndex >= 0 ? STAGES[activeIndex] : null;
  const currentFeedback = activeStage ? state.feedbacks[activeStage] : undefined;

  const openModal = (id: StageId) => {
    playToggleSound(soundEnabled, true);
    setSlideDirection(1);
    setActiveStage(id);
  };

  const closeModal = () => {
    playToggleSound(soundEnabled, false);
    setActiveStage(null);
  };

  const switchStage = (targetId: StageId) => {
    if (!activeStage || targetId === activeStage) return;
    const fromIdx = STAGES.findIndex((s) => s.id === activeStage);
    const toIdx = STAGES.findIndex((s) => s.id === targetId);
    setSlideDirection(toIdx > fromIdx ? 1 : -1);
    playSelectSound(soundEnabled);
    setActiveStage(targetId);
  };

  const updateAnswer = (id: StageId, value: string) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [id]: value },
    }));
  };

  const selectTool = (toolName: string) => {
    playSelectSound(soundEnabled);
    setState((prev) => ({ ...prev, selectedTool: toolName }));
  };

  const fillExample = (id: StageId, text: string) => {
    playSelectSound(soundEnabled);
    updateAnswer(id, text);
  };

  const handleValidate = (id: StageId) => {
    let feedback: ValidationFeedback;

    if (id === 'idea') {
      feedback = validateIdea(state.answers.idea);
    } else if (id === 'tool') {
      feedback = validateToolChoice(state.selectedTool, state.answers.tool);
    } else if (id === 'prompt') {
      feedback = validatePromptText(state.answers.prompt);
    } else if (id === 'bug') {
      feedback = validateBugFixPrompt(state.answers.bug);
    } else {
      feedback = validatePublishPlan(state.answers.publish);
    }

    const isGood = feedback.status === 'good';
    const nextCompleted = { ...state.completed, [id]: isGood };
    const nextCount = STAGES.filter((s) => nextCompleted[s.id]).length;

    setState((prev) => ({
      ...prev,
      feedbacks: { ...prev.feedbacks, [id]: feedback },
      completed: { ...prev.completed, [id]: isGood },
    }));

    if (isGood) {
      if (nextCount === STAGES.length && completedCount < STAGES.length) {
        playCompleteAllSound(soundEnabled);
      } else {
        playSuccessSound(soundEnabled);
      }
    } else {
      playTryAgainSound(soundEnabled);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyText(text);
    if (!ok) return;
    playSelectSound(soundEnabled);
    setCopiedKey(key);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleReset = () => {
    playToggleSound(soundEnabled, false);
    setState(EMPTY_STATE);
    setActiveStage(null);
  };

  const summaryBundle = [
    `Ideia do app: ${state.answers.idea.trim()}`,
    `Ferramenta escolhida: ${state.selectedTool}`,
    '',
    'Meu primeiro prompt:',
    state.answers.prompt.trim(),
  ].join('\n');

  const progressPercent = Math.round((completedCount / STAGES.length) * 100);

  return (
    <section aria-labelledby="oficina-heading" className="space-y-6">
      {/* Cabeçalho da oficina */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2
            id="oficina-heading"
            className="scroll-mt-24 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Oficina do seu primeiro app
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Toque em qualquer etapa para abrir a atividade guiada em tela interativa.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playSelectSound(true);
            }}
            aria-pressed={soundEnabled}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Sons ativos' : 'Sem som'}</span>
          </button>

          {(completedCount > 0 || Object.values(state.answers).some(Boolean)) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recomeçar</span>
            </button>
          )}
        </div>
      </div>

      {/* Barra de progresso animada */}
      <div className="flex items-center gap-3">
        <div
          className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso na oficina"
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
          />
        </div>
        <span className="text-xs font-medium tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap shrink-0">
          {completedCount} de {STAGES.length} concluídas
        </span>
      </div>

      {/* Grade de cartões clicáveis que abrem o pop-up */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {STAGES.map((stage) => {
          const isDone = Boolean(state.completed[stage.id]);
          const hasDraft = state.answers[stage.id].trim().length > 0;

          return (
            <motion.button
              key={stage.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openModal(stage.id)}
              className={`group flex flex-col justify-between text-left rounded-2xl border p-5 min-h-[172px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md ${
                isDone
                  ? 'border-emerald-300 dark:border-emerald-800/80'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums px-2.5 py-1 rounded-lg ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-colors'
                    }`}
                  >
                    {isDone ? 'Concluída' : stage.number}
                  </span>

                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-50">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {stage.shortDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-medium">
                <span
                  className={
                    isDone
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : hasDraft
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-600 dark:text-slate-400'
                  }
                >
                  {isDone ? 'Revisar resposta' : hasDraft ? 'Continuar rascunho' : 'Abrir atividade'}
                </span>
                {isDone && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                )}
              </div>
            </motion.button>
          );
        })}

        {/* 6º cartão: atalho gratuito ou resumo final para fechar a grade 2x3 */}
        <div
          className={`flex flex-col justify-between rounded-2xl border p-5 min-h-[172px] ${
            allCompleted
              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/30'
              : 'border-indigo-200/80 dark:border-indigo-900/70 bg-indigo-50/60 dark:bg-indigo-950/25'
          }`}
        >
          <div className="space-y-2">
            <p
              className={`text-xs font-medium ${
                allCompleted
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-indigo-700 dark:text-indigo-300'
              }`}
            >
              {allCompleted ? 'Pronto para testar!' : 'Acesso gratuito'}
            </p>
            <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-50">
              {allCompleted
                ? 'Leve sua ideia e prompt para o Google AI Studio'
                : 'Quer testar agora no navegador?'}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {allCompleted
                ? 'Copie seu pacote pronto abaixo e veja seu aplicativo ganhar forma de graça.'
                : 'Abra gratuitamente o Google AI Studio em paralelo enquanto pratica as etapas.'}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-3">
            {allCompleted && (
              <button
                type="button"
                onClick={() => handleCopy('final-bundle', summaryBundle)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'final-bundle' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar resumo</span>
                  </>
                )}
              </button>
            )}

            <a
              href={FREE_PRIMARY_TOOL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap"
            >
              <span>Abrir Google AI Studio</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Pop-up modal animado com abas deslizáveis entre as 5 etapas */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeStage && currentStageMeta && (
              <div
                className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-stage-title"
              >
                {/* Fundo escurecido com blur */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={closeModal}
                  className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
                />

                {/* Janela modal refinada */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[86vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
                >
                  {/* Cabeçalho do modal com abas deslizáveis */}
                  <div className="px-5 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800 space-y-3 shrink-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300 tabular-nums">
                          Etapa {currentStageMeta.number} de 05
                        </p>
                        <h3
                          id="modal-stage-title"
                          className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug mt-0.5"
                        >
                          {currentStageMeta.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Fechar janela da atividade"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Navegador deslizável entre as 5 etapas */}
                    <div
                      role="tablist"
                      aria-label="Alternar entre as etapas da oficina"
                      className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 overflow-x-auto"
                    >
                      {STAGES.map((tab) => {
                        const isSelected = tab.id === activeStage;
                        const tabDone = Boolean(state.completed[tab.id]);
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => switchStage(tab.id)}
                            className={`relative flex-1 min-w-[78px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
                              isSelected
                                ? 'text-slate-900 dark:text-slate-50'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="modal-stage-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                className="absolute inset-0 rounded-lg bg-white dark:bg-slate-900 shadow-sm"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1">
                              {tabDone && (
                                <Check
                                  className="w-3 h-3 text-emerald-600 dark:text-emerald-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{tab.shortLabel}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Corpo rolável com transição deslizante entre etapas */}
                  <div className="flex-1 overflow-y-auto px-5 py-5">
                    <AnimatePresence mode="wait" custom={slideDirection}>
                      <motion.div
                        key={activeStage}
                        custom={slideDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-4"
                      >
                        {activeStage === 'idea' && (
                          <>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              Escreva em uma ou duas frases uma ideia simples que resolva um problema do seu dia e caiba em uma única tela.
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                Inspirações:
                              </span>
                              {IDEA_INSPIRATIONS.map((ex) => (
                                <button
                                  key={ex.label}
                                  type="button"
                                  onClick={() => fillExample('idea', ex.text)}
                                  className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {ex.label}
                                </button>
                              ))}
                            </div>

                            <textarea
                              rows={4}
                              value={state.answers.idea}
                              onChange={(e) => updateAnswer('idea', e.target.value)}
                              placeholder="Ex.: Um app para anotar meus gastos da semana e mostrar o total no topo da tela..."
                              aria-label="Descreva sua ideia de aplicativo"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                          </>
                        )}

                        {activeStage === 'tool' && (
                          <>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              Selecione uma ferramenta abaixo (preferimos as gratuitas no navegador para começar sem instalação) e explique em uma frase sua escolha.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {TOOL_CHOICES.map((tool) => {
                                const selected = state.selectedTool === tool.name;
                                return (
                                  <button
                                    key={tool.name}
                                    type="button"
                                    onClick={() => selectTool(tool.name)}
                                    aria-pressed={selected}
                                    className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                      selected
                                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 dark:border-indigo-500'
                                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                        {tool.name}
                                      </span>
                                      <span
                                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                          selected
                                            ? 'border-indigo-600 bg-indigo-600 text-white'
                                            : 'border-slate-300 dark:border-slate-600'
                                        }`}
                                      >
                                        {selected && <Check className="w-2.5 h-2.5" aria-hidden="true" />}
                                      </span>
                                    </div>
                                    <p className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300 mt-0.5">
                                      {tool.tag}
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                                      {tool.note}
                                    </p>
                                  </button>
                                );
                              })}
                            </div>

                            <textarea
                              rows={2}
                              value={state.answers.tool}
                              onChange={(e) => updateAnswer('tool', e.target.value)}
                              placeholder={`Ex.: Escolhi ${state.selectedTool} porque funciona grátis no navegador sem instalar nada.`}
                              aria-label="Explique por que escolheu essa ferramenta"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                          </>
                        )}

                        {activeStage === 'prompt' && (
                          <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-sm text-slate-600 dark:text-slate-300">
                                Monte seu primeiro pedido com os 3 pilares:
                              </p>
                              <button
                                type="button"
                                onClick={() => fillExample('prompt', EXAMPLE_PROMPT)}
                                className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer whitespace-nowrap"
                              >
                                Usar exemplo
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                              <span
                                className={`inline-flex items-center gap-1.5 font-medium ${
                                  promptPillars.hasContext
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Contexto
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 font-medium ${
                                  promptPillars.hasVisual
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Visual
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 font-medium ${
                                  promptPillars.hasFeatures
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Funções
                              </span>
                            </div>

                            <textarea
                              rows={4}
                              value={state.answers.prompt}
                              onChange={(e) => updateAnswer('prompt', e.target.value)}
                              placeholder="Ex.: Quero criar um app para controlar minha leitura. Visual claro com cor azul e letras legíveis. Quero adicionar livros, marcar como lido e ver o total..."
                              aria-label="Escreva seu primeiro prompt"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />

                            {state.answers.prompt.trim().length > 0 && (
                              <button
                                type="button"
                                onClick={() => handleCopy('modal-prompt', state.answers.prompt)}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                              >
                                {copiedKey === 'modal-prompt' ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                    <span>Prompt copiado!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Copiar meu prompt</span>
                                  </>
                                )}
                              </button>
                            )}
                          </>
                        )}

                        {activeStage === 'bug' && (
                          <>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              Imagine que você clicou em &ldquo;Adicionar item&rdquo; e o aviso abaixo apareceu no console. Escreva como pediria para a IA consertar sem mexer no resto.
                            </p>

                            <div className="rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <Terminal className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <code className="font-mono text-xs text-rose-300 break-words">
                                  {SIMULATED_CONSOLE_ERROR}
                                </code>
                              </div>
                              <button
                                type="button"
                                onClick={() => fillExample('bug', EXAMPLE_BUG_FIX)}
                                className="text-xs font-medium text-indigo-300 hover:text-indigo-200 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                              >
                                Ver exemplo bom
                              </button>
                            </div>

                            <textarea
                              rows={4}
                              value={state.answers.bug}
                              onChange={(e) => updateAnswer('bug', e.target.value)}
                              placeholder="Conte qual botão você clicou, cole a mensagem de erro e diga o que esperava acontecer..."
                              aria-label="Escreva como pediria para corrigir o erro"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                          </>
                        )}

                        {activeStage === 'publish' && (
                          <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Dê um nome para o app, resuma o que ele faz e diga onde vai salvar ou compartilhar o link.
                              </p>
                              <button
                                type="button"
                                onClick={() => fillExample('publish', EXAMPLE_PUBLISH_PLAN)}
                                className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer whitespace-nowrap"
                              >
                                Usar exemplo
                              </button>
                            </div>

                            <textarea
                              rows={4}
                              value={state.answers.publish}
                              onChange={(e) => updateAnswer('publish', e.target.value)}
                              placeholder="Ex.: Vou chamar de Mercado Fácil, publicar o link pelo Google AI Studio, salvar no GitHub e pedir para um amigo testar..."
                              aria-label="Descreva seu plano para publicar e salvar o app"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                          </>
                        )}

                        {/* Retorno animado da validação */}
                        <AnimatePresence mode="wait">
                          {currentFeedback && (
                            <motion.div
                              key={`${activeStage}-${currentFeedback.status}-${currentFeedback.headline}`}
                              initial={{ opacity: 0, y: 10, scale: 0.985 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              role="status"
                              aria-live="polite"
                              className={`rounded-xl border p-4 space-y-2 ${
                                currentFeedback.status === 'good'
                                  ? 'border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/35'
                                  : currentFeedback.status === 'improve'
                                  ? 'border-amber-200 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/35'
                                  : 'border-rose-200 dark:border-rose-800/80 bg-rose-50/80 dark:bg-rose-950/35'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                {currentFeedback.status === 'good' ? (
                                  <CheckCircle2
                                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <AlertCircle
                                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                                      currentFeedback.status === 'improve'
                                        ? 'text-amber-600 dark:text-amber-400'
                                        : 'text-rose-600 dark:text-rose-400'
                                    }`}
                                    aria-hidden="true"
                                  />
                                )}

                                <div className="space-y-1.5 min-w-0">
                                  <p
                                    className={`text-sm font-semibold ${
                                      currentFeedback.status === 'good'
                                        ? 'text-emerald-900 dark:text-emerald-200'
                                        : currentFeedback.status === 'improve'
                                        ? 'text-amber-900 dark:text-amber-200'
                                        : 'text-rose-900 dark:text-rose-200'
                                    }`}
                                  >
                                    {currentFeedback.headline}
                                  </p>
                                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                    {currentFeedback.message}
                                  </p>

                                  {currentFeedback.tips.length > 0 && (
                                    <ul className="pt-1 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 list-disc list-inside">
                                      {currentFeedback.tips.map((tip, tipIdx) => (
                                        <li key={tipIdx}>{tip}</li>
                                      ))}
                                    </ul>
                                  )}

                                  {currentFeedback.status === 'good' &&
                                    currentFeedback.recommendedTool && (
                                      <div className="pt-2">
                                        <a
                                          href={currentFeedback.recommendedTool.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap"
                                        >
                                          <span>
                                            Testar no {currentFeedback.recommendedTool.name}
                                            {currentFeedback.recommendedTool.isFreeFriendly
                                              ? ' (grátis)'
                                              : ''}
                                          </span>
                                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                        </a>
                                      </div>
                                    )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Rodapé de navegação e validação do modal */}
                  <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex items-center justify-between gap-3 shrink-0">
                    <button
                      type="button"
                      disabled={activeIndex <= 0}
                      onClick={() =>
                        activeIndex > 0 && switchStage(STAGES[activeIndex - 1].id)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Anterior</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleValidate(activeStage)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      {activeStage === 'idea' && 'Validar minha ideia'}
                      {activeStage === 'tool' && 'Confirmar escolha'}
                      {activeStage === 'prompt' && 'Avaliar meu prompt'}
                      {activeStage === 'bug' && 'Validar pedido'}
                      {activeStage === 'publish' && 'Finalizar plano'}
                    </button>

                    {activeIndex < STAGES.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => switchStage(STAGES[activeIndex + 1].id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span className="hidden sm:inline">Próxima</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={closeModal}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Concluir</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
