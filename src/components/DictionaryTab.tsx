import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS, TERM_CATEGORIES, TermCategory } from '../data/terms';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function DictionaryTab() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | TermCategory>('Todos');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: GLOSSARY_TERMS.length };
    for (const cat of TERM_CATEGORIES) {
      counts[cat] = GLOSSARY_TERMS.filter((t) => t.category === cat).length;
    }
    return counts;
  }, []);

  const filteredTerms = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    return GLOSSARY_TERMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = normalizeText(
        [
          item.term,
          ...(item.aliases ?? []),
          item.category,
          item.shortDefinition,
          item.analogy,
        ].join(' ')
      );
      return haystack.includes(normalizedQuery);
    });
  }, [query, selectedCategory]);

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('Todos');
  };

  return (
    <div className="space-y-10">
      <section className="pt-2 md:pt-4 max-w-3xl">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-2">
          Consulta rápida sem jargões difíceis
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Dicionário Descomplicado
        </h1>
        <p className="mt-3 text-base leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[65ch]">
          Explicações curtas e analogias do dia a dia para cada termo usado no guia.
        </p>
      </section>

      {/* Busca e filtros por categoria */}
      <section aria-label="Buscar e filtrar termos" className="space-y-4">
        <div className="relative max-w-xl">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome ou significado (ex.: API, botão, erro)..."
            aria-label="Buscar termos no dicionário"
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar texto de busca"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filtrar termos por categoria"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800"
          >
            {(['Todos', ...TERM_CATEGORIES] as const).map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? 'text-slate-900 dark:text-slate-50'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dict-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-slate-900 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span className="tabular-nums opacity-65">
                      {categoryCounts[category]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
            Mostrando {filteredTerms.length} de {GLOSSARY_TERMS.length} termos
          </p>
        </div>
      </section>

      {/* Grade de termos */}
      {filteredTerms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
            >
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium mb-1">
                    {item.category}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                    {item.id === 'c-lang' ? 'C (Linguagem)' : item.term}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.shortDefinition}
                </p>

                <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 p-3.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    Analogia:{' '}
                  </span>
                  {item.analogy}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {item.sourceName}
                </span>
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-indigo-200 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                >
                  <span>Aprender mais fora do app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Nenhum termo encontrado para &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tente buscar por uma palavra mais curta ou limpar o filtro de categoria.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-2 inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
          >
            Limpar busca e filtros
          </button>
        </div>
      )}
    </div>
  );
}
