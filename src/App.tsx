/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  ExternalLink,
  Lightbulb,
  Moon,
  Sun,
} from 'lucide-react';
import { GuideTab } from './components/GuideTab';
import { TipsAndPromptsTab } from './components/TipsAndPromptsTab';
import { DictionaryTab } from './components/DictionaryTab';
import { ExternalLinksTab } from './components/ExternalLinksTab';

type TabId = 'comecar' | 'dicas' | 'dicionario' | 'trilha';

interface NavTab {
  id: TabId;
  label: string;
  mobileLabel: string;
  icon: typeof Compass;
}

const NAV_TABS: readonly NavTab[] = [
  { id: 'comecar', label: 'Comece Aqui', mobileLabel: 'Começar', icon: Compass },
  { id: 'dicas', label: 'Dicas & Prompts', mobileLabel: 'Prompts', icon: Lightbulb },
  { id: 'dicionario', label: 'Dicionário', mobileLabel: 'Dicionário', icon: BookOpen },
  { id: 'trilha', label: 'Trilha Externa', mobileLabel: 'Links', icon: ExternalLink },
] as const;

const THEME_STORAGE_KEY = 'vibestart_theme_v1';

function getInitialDarkMode(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignora erro caso localStorage esteja indisponível
  }
  return false;
}

const screenVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 22 : -22,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -22 : 22,
    opacity: 0,
  }),
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('comecar');
  const [direction, setDirection] = useState<number>(1);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignora erro de armazenamento
    }
  }, [isDark]);

  const handleSelectTab = (tab: TabId) => {
    if (tab === activeTab) return;
    const fromIdx = NAV_TABS.findIndex((t) => t.id === activeTab);
    const toIdx = NAV_TABS.findIndex((t) => t.id === tab);
    setDirection(toIdx > fromIdx ? 1 : -1);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        {/* Barra superior estilo app */}
        <header className="sticky top-0 z-40 bg-slate-50/88 dark:bg-slate-950/88 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
            {/* Zona 1: Marca */}
            <button
              type="button"
              onClick={() => handleSelectTab('comecar')}
              className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
            >
              Vibestart
            </button>

            {/* Zona 2: Abas deslizáveis (desktop) */}
            <nav
              aria-label="Navegação principal"
              className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
            >
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isActive
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="app-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-white dark:bg-slate-800 shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Zona 3: Tema */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                title={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shrink-0"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Área principal com transição animada deslizante */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 md:py-12 overflow-x-clip">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTab}
              custom={direction}
              variants={screenVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'comecar' && <GuideTab onGoToTab={handleSelectTab} />}
              {activeTab === 'dicas' && <TipsAndPromptsTab />}
              {activeTab === 'dicionario' && <DictionaryTab />}
              {activeTab === 'trilha' && <ExternalLinksTab />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Rodapé discreto (desktop) */}
        <footer className="hidden md:block border-t border-slate-200 dark:border-slate-800 mt-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p className="flex items-center gap-2">
              <span className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">
                Vibestart
              </span>
              <span aria-hidden="true">·</span>
              <span>Primeiros passos no Vibe Coding</span>
            </p>

            <div className="flex items-center gap-5">
              {NAV_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </footer>

        {/* Barra inferior estilo app nativo (mobile) */}
        <nav
          aria-label="Navegação inferior"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2"
        >
          <div className="h-full grid grid-cols-4 items-center">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`relative h-full flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute top-0 inset-x-4 h-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                    />
                  )}
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="whitespace-nowrap">{tab.mobileLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </MotionConfig>
  );
}
