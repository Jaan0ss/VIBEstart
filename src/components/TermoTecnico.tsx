import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink } from 'lucide-react';
import { GlossaryTerm } from '../data/terms';

interface TermoTecnicoProps {
  term: GlossaryTerm;
  /** Texto exibido no corpo da frase (preserva maiúsculas/plural originais) */
  displayText?: string;
}

interface TooltipPosition {
  top: number;
  left: number;
  placement: 'top' | 'bottom';
  arrowLeft: number;
}

const VIEWPORT_PADDING = 12;
const TOOLTIP_GAP = 10;

export function TermoTecnico({ term, displayText }: TermoTecnicoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const handleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 90);
  };

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    const tooltip = tooltipRef.current;
    if (!anchor || !tooltip) return;

    const anchorRect = anchor.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const anchorCenterX = anchorRect.left + anchorRect.width / 2;
    let left = anchorCenterX - tooltipRect.width / 2;

    if (left < VIEWPORT_PADDING) {
      left = VIEWPORT_PADDING;
    } else if (left + tooltipRect.width > vw - VIEWPORT_PADDING) {
      left = Math.max(VIEWPORT_PADDING, vw - tooltipRect.width - VIEWPORT_PADDING);
    }

    const spaceAbove = anchorRect.top;
    const spaceBelow = vh - anchorRect.bottom;
    const needed = tooltipRect.height + TOOLTIP_GAP + VIEWPORT_PADDING;

    const placement: 'top' | 'bottom' =
      spaceAbove >= needed || spaceAbove >= spaceBelow ? 'top' : 'bottom';

    let top =
      placement === 'top'
        ? anchorRect.top - tooltipRect.height - TOOLTIP_GAP
        : anchorRect.bottom + TOOLTIP_GAP;

    if (top < VIEWPORT_PADDING) {
      top = VIEWPORT_PADDING;
    } else if (top + tooltipRect.height > vh - VIEWPORT_PADDING) {
      top = Math.max(VIEWPORT_PADDING, vh - tooltipRect.height - VIEWPORT_PADDING);
    }

    const rawArrowLeft = anchorCenterX - left;
    const arrowLeft = Math.min(Math.max(rawArrowLeft, 18), tooltipRect.width - 18);

    setPosition({ top, left, placement, arrowLeft });
  }, []);

  useLayoutEffect(() => {
    if (isOpen) {
      updatePosition();
    } else {
      setPosition(null);
    }
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handleScrollOrResize = () => updatePosition();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        anchorRef.current?.blur();
      }
    };

    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, updatePosition]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  const tooltipId = `tooltip-termo-${term.id}`;

  return (
    <>
      <a
        ref={anchorRef}
        href={term.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={isOpen ? tooltipId : undefined}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
        className="inline text-indigo-700 dark:text-indigo-300 font-medium underline decoration-dotted decoration-indigo-500/80 dark:decoration-indigo-400/80 underline-offset-4 hover:text-indigo-900 dark:hover:text-indigo-200 hover:decoration-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950 rounded-sm transition-colors duration-150"
      >
        {displayText ?? term.term}
      </a>

      {isOpen &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            onMouseEnter={handleOpen}
            onMouseLeave={handleClose}
            style={{
              position: 'fixed',
              top: position ? `${position.top}px` : '-9999px',
              left: position ? `${position.left}px` : '-9999px',
              opacity: position ? 1 : 0,
            }}
            className="z-50 w-[min(320px,calc(100vw-24px))] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 shadow-xl shadow-slate-900/10 dark:shadow-black/40 text-left transition-opacity duration-150"
          >
            {position && (
              <span
                aria-hidden="true"
                style={{ left: `${position.arrowLeft}px` }}
                className={`absolute -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 ${
                  position.placement === 'top'
                    ? '-bottom-[6px] border-r border-b'
                    : '-top-[6px] border-l border-t'
                }`}
              />
            )}

            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
                {term.term}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                {term.sourceName}
              </span>
            </div>

            <p className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
              {term.shortDefinition}
            </p>

            <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Clique para ler um guia completo sobre isso</span>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
