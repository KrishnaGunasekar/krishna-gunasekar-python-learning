import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw, Shuffle } from 'lucide-react';
import type { ParsonsPuzzleData } from '../types/course';

interface Props {
  puzzle: ParsonsPuzzleData;
  alreadySolved: boolean;
  onSolved: (id: string) => void;
}

function deterministicShuffle(lines: string[]): string[] {
  // Deterministic non-sorted order so it's always scrambled on load
  if (lines.length === 4) {
    return [lines[2], lines[0], lines[3], lines[1]];
  }
  return [...lines].reverse();
}

export const ParsonsPuzzle: React.FC<Props> = ({ puzzle, alreadySolved, onSolved }) => {
  const initialOrder = useMemo(
    () => (alreadySolved ? puzzle.correctLines : deterministicShuffle(puzzle.correctLines)),
    [puzzle.correctLines, alreadySolved]
  );

  const [lines, setLines] = useState<string[]>(initialOrder);
  const [status, setStatus] = useState<'idle' | 'passed' | 'wrong'>(alreadySolved ? 'passed' : 'idle');

  const moveLine = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= lines.length) return;
    const next = [...lines];
    [next[idx], next[target]] = [next[target], next[idx]];
    setLines(next);
    setStatus('idle');
  };

  const handleCheck = () => {
    const ok = lines.every((line, i) => line === puzzle.correctLines[i]);
    if (ok) {
      setStatus('passed');
      onSolved(puzzle.id);
    } else {
      setStatus('wrong');
    }
  };

  const handleReset = () => {
    setLines(deterministicShuffle(puzzle.correctLines));
    setStatus('idle');
  };

  return (
    <section className="parsons-card">
      <div className="parsons-head">
        <div>
          <span className="parsons-badge">
            <Shuffle size={13} /> Code Ordering Puzzle · +25 XP
          </span>
          <h3>{puzzle.title}</h3>
        </div>
        {status === 'passed' && (
          <span className="parsons-done">
            <CheckCircle2 size={15} /> Solved
          </span>
        )}
      </div>
      <p className="parsons-prompt">{puzzle.prompt}</p>

      <div className="parsons-list">
        {lines.map((line, idx) => (
          <div key={`${line}-${idx}`} className={`parsons-item ${status === 'passed' ? 'ok' : ''}`}>
            <span className="parsons-ln">{idx + 1}</span>
            <code className="parsons-code">{line}</code>
            <div className="parsons-arrows">
              <button
                type="button"
                className="arrow-btn"
                disabled={idx === 0}
                onClick={() => moveLine(idx, -1)}
                aria-label="Move line up"
              >
                <ArrowUp size={14} />
              </button>
              <button
                type="button"
                className="arrow-btn"
                disabled={idx === lines.length - 1}
                onClick={() => moveLine(idx, 1)}
                aria-label="Move line down"
              >
                <ArrowDown size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="parsons-actions">
        <button type="button" className="btn-check" onClick={handleCheck}>
          <CheckCircle2 size={14} /> Check Order
        </button>
        <button type="button" className="btn-reset" onClick={handleReset}>
          <RotateCcw size={14} /> Shuffle
        </button>
      </div>

      {status === 'wrong' && (
        <div className="check-banner failed" style={{ marginTop: '0.65rem' }}>
          Not quite in the right execution order. Hint: {puzzle.hint}
        </div>
      )}
      {status === 'passed' && (
        <div className="check-banner passed" style={{ marginTop: '0.65rem' }}>
          Correct! Python runs line 1 → 2 → 3 → 4 cleanly from top to bottom.
        </div>
      )}
    </section>
  );
};
