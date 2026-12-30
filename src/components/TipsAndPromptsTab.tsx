import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  XCircle,
} from 'lucide-react';
import {
  MISTAKE_PAIRS,
  PROMPT_CATEGORIES,
  PROMPT_TEMPLATES,
  PromptCategory,
} from '../data/tipsAndPrompts';
import { createTermHighlighter } from '../utils/termParser';

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Cai no método alternativo abaixo
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function TipsAndPromptsTab() {
  const [activeCategory, setActiveCategory] = useState<'Todas' | PromptCategory>('Todas');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const hl = createTermHighlighter();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (!ok) return;

    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const visiblePrompts =
    activeCategory === 'Todas'
      ? PROMPT_TEMPLATES
      : PROMPT_TEMPLATES.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-16">
      {/* Cabeçalho da aba */}
      <section className="pt-2 md:pt-4 max-w-3xl">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-2">
          Aprenda com quem já errou antes
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Dicas de Ouro e Prompts Prontos
        </h1>
        <p className="mt-3 text-base leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[66ch]">
          {hl.render(
            'A diferença entre um aplicativo que frustra e um que funciona quase sempre está na forma como você escreve cada Prompt. Compare os hábitos mais comuns abaixo e copie modelos prontos para adaptar ao seu projeto.'
          )}
        </p>
      </section>

      {/* Erros comuns vs. Jeito certo */}
      <section aria-labelledby="erros-heading" className="space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2
            id="erros-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Erros comuns vs. Jeito certo
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Seis atalhos práticos para evitar retrabalho desde a primeira conversa com a IA.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {MISTAKE_PAIRS.map((pair) => (
            <article
              key={pair.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div className="px-6 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {pair.topic}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-400">
                    <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Evite fazer assim</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {hl.render(pair.mistakeTitle)}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {hl.render(pair.mistakeText)}
                  </p>
                </div>

                <div className="p-6 space-y-2 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Jeito certo</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {hl.render(pair.rightTitle)}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {hl.render(pair.rightText)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Prompts Prontos para Copiar */}
      <section aria-labelledby="prompts-heading" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2
              id="prompts-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              Prompts Prontos para Copiar
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Troque o que está entre colchetes pelas informações do seu projeto e cole na sua ferramenta.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar prompts por situação"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 self-start lg:self-auto"
          >
            {(['Todas', ...PROMPT_CATEGORIES] as const).map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? 'text-slate-900 dark:text-slate-50'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="prompt-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-slate-900 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {visiblePrompts.map((template) => {
            const isCopied = copiedId === template.id;
            return (
              <article
                key={template.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {template.category} · {template.whenToUse}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {template.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(template.id, template.text)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copiar Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-4 overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words">
                  {template.text}
                </pre>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
