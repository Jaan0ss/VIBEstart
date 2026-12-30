import { ArrowUpRight } from 'lucide-react';
import { RESOURCE_GROUPS } from '../data/externalLinks';

export function ExternalLinksTab() {
  return (
    <div className="space-y-14">
      <section className="pt-2 md:pt-4 max-w-3xl">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-2">
          Seleção gratuita e confiável em português
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Trilha Externa para Ir Além
        </h1>
        <p className="mt-3 text-base leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[66ch]">
          Quando quiser entender melhor como a web e os aplicativos funcionam por trás da conversa com a IA, comece por um desses materiais gratuitos. Todos os links abrem em uma nova aba.
        </p>
      </section>

      <div className="space-y-12">
        {RESOURCE_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`} className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h2
                id={`group-${group.id}`}
                className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
              >
                {group.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {group.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {item.provider}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.level}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                    >
                      <span>Acessar recurso</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
