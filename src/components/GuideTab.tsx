import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Lightbulb,
} from 'lucide-react';
import { GUIDE_INTRO, GUIDE_STEPS, TOOL_OPTIONS } from '../data/guideContent';
import { createTermHighlighter } from '../utils/termParser';
import { FirstAppLab } from './FirstAppLab';

interface GuideTabProps {
  onGoToTab: (tab: 'dicas' | 'dicionario' | 'trilha') => void;
}

const stepSlideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -28 : 28,
    opacity: 0,
  }),
};

export function GuideTab({ onGoToTab }: GuideTabProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const hl = createTermHighlighter();

  const currentStep = GUIDE_STEPS[stepIndex];

  const selectStep = (targetIndex: number) => {
    if (targetIndex === stepIndex) return;
    setStepDirection(targetIndex > stepIndex ? 1 : -1);
    setStepIndex(targetIndex);
  };

  return (
    <div className="space-y-16">
      {/* Introdução */}
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-2.5">
          {GUIDE_INTRO.eyebrow}
        </p>
        <h1 className="text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-50">
          {GUIDE_INTRO.title}
        </h1>

        <div className="mt-5 space-y-3 text-base leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[66ch]">
          {GUIDE_INTRO.paragraphs.map((paragraph, index) => (
            <p key={index}>{hl.render(paragraph)}</p>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#oficina-heading"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Ir para a oficina prática</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onGoToTab('dicionario')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explorar dicionário</span>
          </button>
        </div>
      </section>

      {/* 1. Caminho em 5 passos */}
      <section aria-labelledby="passos-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2
              id="passos-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              Seu caminho em 5 passos
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Deslize pelas abas abaixo para entender cada fase no seu ritmo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Selecionar passo do guia"
            className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 self-start sm:self-auto"
          >
            {GUIDE_STEPS.map((step, idx) => {
              const isSelected = idx === stepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectStep(idx)}
                  className={`relative px-3 py-1.5 rounded-lg font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-slate-900 dark:text-slate-50'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="guide-step-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-slate-800 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{step.number}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="p-6 md:p-8 overflow-x-clip">
            <AnimatePresence mode="wait" custom={stepDirection}>
              <motion.div
                key={currentStep.number}
                custom={stepDirection}
                variants={stepSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-[84px_1fr] gap-5 items-start"
              >
                <div className="flex items-center md:flex-col md:items-start gap-2">
                  <span className="font-mono text-3xl font-medium tabular-nums text-indigo-600 dark:text-indigo-400">
                    {currentStep.number}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Etapa
                  </span>
                </div>

                <div className="space-y-3 max-w-[68ch]">
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-slate-50">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {hl.render(currentStep.summary)}
                  </p>
                  <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                    {hl.render(currentStep.details)}
                  </p>

                  {currentStep.tip && (
                    <div className="pt-3 flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
                      <Lightbulb
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{hl.render(currentStep.tip)}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="px-6 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => selectStep(stepIndex - 1)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {stepIndex + 1} / {GUIDE_STEPS.length}
            </span>

            <button
              type="button"
              disabled={stepIndex === GUIDE_STEPS.length - 1}
              onClick={() => selectStep(stepIndex + 1)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>Próximo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Indicações de ferramentas e qual funciona melhor para cada projeto */}
      <section aria-labelledby="ferramentas-heading" className="space-y-5">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2
            id="ferramentas-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Qual ferramenta escolher para cada projeto
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Todas aceitam pedidos em português. Veja qual combina melhor com o tipo de app que você quer criar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOOL_OPTIONS.map((tool) => (
            <motion.div
              key={tool.name}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
            >
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {tool.accessNote} · {tool.idealFor}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {tool.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tool.description}
                </p>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 p-3.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Funciona melhor para:{' '}
                  </span>
                  {tool.projectTypes}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                >
                  <span>Conhecer {tool.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Direcionamento final para as atividades práticas em pop-up */}
      <div className="scroll-mt-24">
        <FirstAppLab />
      </div>
    </div>
  );
}
