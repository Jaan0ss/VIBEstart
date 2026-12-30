import { Fragment, ReactNode } from 'react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../data/terms';
import { TermoTecnico } from '../components/TermoTecnico';

interface MatchCandidate {
  phrase: string;
  term: GlossaryTerm;
  caseSensitive: boolean;
}

const WORD_CHAR_REGEX = /[\p{L}\p{N}]/u;

function buildCandidates(): MatchCandidate[] {
  const candidates: MatchCandidate[] = [];

  for (const term of GLOSSARY_TERMS) {
    if (term.id === 'c-lang') {
      // Evita destacar a letra "C" isolada em listas ou siglas comuns
      for (const alias of term.aliases ?? []) {
        candidates.push({ phrase: alias, term, caseSensitive: false });
      }
      continue;
    }

    candidates.push({
      phrase: term.term,
      term,
      caseSensitive: Boolean(term.caseSensitive),
    });

    for (const alias of term.aliases ?? []) {
      candidates.push({
        phrase: alias,
        term,
        caseSensitive: Boolean(term.caseSensitive),
      });
    }
  }

  // Termos maiores primeiro para evitar conflitos de substring
  candidates.sort((a, b) => b.phrase.length - a.phrase.length);
  return candidates;
}

const CANDIDATES = buildCandidates();

function isBoundary(text: string, index: number): boolean {
  if (index < 0 || index >= text.length) return true;
  return !WORD_CHAR_REGEX.test(text[index]);
}

function findNextMatch(
  text: string,
  fromIndex: number,
  seenTermIds: Set<string>
): { start: number; end: number; term: GlossaryTerm; matchedText: string } | null {
  let best: { start: number; end: number; term: GlossaryTerm; matchedText: string } | null = null;
  const lowerText = text.toLowerCase();

  for (const candidate of CANDIDATES) {
    if (seenTermIds.has(candidate.term.id)) continue;

    const haystack = candidate.caseSensitive ? text : lowerText;
    const needle = candidate.caseSensitive
      ? candidate.phrase
      : candidate.phrase.toLowerCase();

    let searchStart = fromIndex;

    while (searchStart < text.length) {
      const idx = haystack.indexOf(needle, searchStart);
      if (idx === -1) break;

      const endIdx = idx + needle.length;
      if (isBoundary(text, idx - 1) && isBoundary(text, endIdx)) {
        if (
          !best ||
          idx < best.start ||
          (idx === best.start && needle.length > best.end - best.start)
        ) {
          best = {
            start: idx,
            end: endIdx,
            term: candidate.term,
            matchedText: text.slice(idx, endIdx),
          };
        }
        break;
      }

      searchStart = idx + 1;
    }
  }

  return best;
}

export interface TermHighlighter {
  /** Renderiza um texto destacando apenas a 1ª ocorrência de cada termo na página/aba atual */
  render: (text: string) => ReactNode;
}

/**
 * Cria um marcador determinístico por aba/seção.
 * Instancie uma vez no início da renderização da aba para garantir que
 * apenas a primeira aparição de cada termo receba destaque visual e tooltip.
 */
export function createTermHighlighter(): TermHighlighter {
  const seenTermIds = new Set<string>();
  let chunkKey = 0;

  return {
    render(text: string): ReactNode {
      if (!text) return null;

      const nodes: ReactNode[] = [];
      let cursor = 0;

      while (cursor < text.length) {
        const match = findNextMatch(text, cursor, seenTermIds);
        if (!match) {
          nodes.push(text.slice(cursor));
          break;
        }

        if (match.start > cursor) {
          nodes.push(text.slice(cursor, match.start));
        }

        seenTermIds.add(match.term.id);
        nodes.push(
          <TermoTecnico
            key={`${match.term.id}-${chunkKey++}`}
            term={match.term}
            displayText={match.matchedText}
          />
        );

        cursor = match.end;
      }

      if (nodes.length === 1) return nodes[0];

      return (
        <>
          {nodes.map((node, index) => (
            <Fragment key={index}>{node}</Fragment>
          ))}
        </>
      );
    },
  };
}
