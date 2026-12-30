import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import {
  FIRST_APP_CHECKLIST,
  GUIDE_INTRO,
  GUIDE_STEPS,
  TOOL_OPTIONS,
} from '../data/guideContent';
import { createTermHighlighter } from '../utils/termParser';

interface GuideTabProps {
  onGoToTab: (tab: 'dicas' | 'dicionario' | 'trilha') => void;
}

const CHECKLIST_STORAGE_KEY = 'vibestart_first_app_checklist_v1';

function loadChecklist(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed;
    return {};
  } catch {
    return {};
  }
}

export function GuideTab({ onGoToTab }: GuideTabProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(loadChecklist);
  const hl = createTermHighlighter();

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }, [checkedItems]);

  const completedCount = FIRST_APP_CHECKLIST.filter((item) => checkedItems[item.id]).length;

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  return (
    <div className="space-y-16">
      {/* Introdução acolhedora */}
      <section className="pt-2 md:pt-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-3">
            {GUIDE_INTRO.eyebrow}
          </p>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-bold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-50">
            {GUIDE_INTRO.title}
          </h1>

          <div className="mt-6 space-y-4 text-base md:text-[17px] leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[68ch]">
            {GUIDE_INTRO.paragraphs.map((paragraph, index) => (
              <p key={index}>{hl.render(paragraph)}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onGoToTab('dicas')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ver prompts prontos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onGoToTab('dicionario')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explorar dicionário</span>
            </button>
          </div>
        </div>
      </section>

      {/* Passo a passo visual em 5 etapas */}
      <section aria-labelledby="passos-heading" className="space-y-8">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
          <h2
            id="passos-heading"
            className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Seu caminho em 5 passos
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-400">
            Siga a ordem com calma — cada palavra sublinhada abre uma explicação rápida ao passar o mouse.
          </p>
        </div>

        <ol className="space-y-5">
          {GUIDE_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] gap-5 md:gap-6 items-start">
                <div className="flex items-center md:flex-col md:items-start gap-2">
                  <span className="font-mono text-2xl md:text-3xl font-medium tabular-nums text-indigo-600 dark:text-indigo-400">
                    {step.number}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Etapa
                  </span>
                </div>

                <div className="space-y-3 max-w-[70ch]">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    {step.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {hl.render(step.summary)}
                  </p>
                  <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                    {hl.render(step.details)}
                  </p>

                  {step.tip && (
                    <div className="pt-3 flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
                      <Lightbulb
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{hl.render(step.tip)}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Comparativo simples das ferramentas */}
      <section aria-labelledby="ferramentas-heading" className="space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2
            id="ferramentas-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Onde testar seu primeiro projeto
          </h2>
          <p className="mt-1.5 text-sm md:text-base text-slate-600 dark:text-slate-400">
            Todas as opções abaixo aceitam pedidos em português. Escolha uma para experimentar hoje.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOOL_OPTIONS.map((tool) => (
            <div
              key={tool.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {tool.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Ideal para · {tool.idealFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tool.description}
                </p>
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
            </div>
          ))}
        </div>
      </section>

      {/* Checklist interativo do primeiro app (salvo no navegador) */}
      <section aria-labelledby="checklist-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2
              id="checklist-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              Lista rápida do seu primeiro app
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Marque cada passo conforme avançar — fica salvo só neste navegador.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-sm font-medium tabular-nums text-slate-700 dark:text-slate-300">
              {completedCount} de {FIRST_APP_CHECKLIST.length} feitos
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recomeçar</span>
              </button>
            )}
          </div>
        </div>

        <ul className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {FIRST_APP_CHECKLIST.map((item) => {
            const isChecked = Boolean(checkedItems[item.id]);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggleChecklistItem(item.id)}
                  className="w-full flex items-start gap-4 px-5 py-4 md:px-6 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isChecked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[15px] font-medium ${
                        isChecked
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                      {item.hint}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
