import React, { useEffect, useRef, useState } from 'react';
import { BookMarked, BookOpen, Search, ShieldCheck, X } from 'lucide-react';
import { ALL_CHAPTERS, ALL_CHEATSHEET_ITEMS } from '../data/allChapters';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
  onOpenCheatSheet: () => void;
}

export const GlobalSearchModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenCheatSheet,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingLessons = ALL_CHAPTERS.flatMap((ch) =>
    ch.lessons
      .filter(
        (l) =>
          !q ||
          l.title.toLowerCase().includes(q) ||
          l.subtitle.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q)
      )
      .map((l) => ({
        chapterNum: ch.number,
        chapterTitle: ch.title,
        lesson: l,
        route: `/chapter-${ch.number}/${l.slug}`,
      }))
  ).slice(0, 10);

  const matchingCheats = ALL_CHEATSHEET_ITEMS.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.snippet.toLowerCase().includes(q)
  ).slice(0, 6);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search course">
        <div className="search-modal-bar">
          <Search size={17} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search 18 chapters, lessons, decorators, asyncio, regex..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="search-modal-results">
          {(!q || 'final assessment exam hard'.includes(q)) && (
            <button
              type="button"
              className="search-res-item highlight"
              onClick={() => {
                onNavigate('/final-assessment');
                onClose();
              }}
            >
              <ShieldCheck size={16} />
              <div>
                <strong>Hard-Level Final Coding Assessment</strong>
                <span>76 programming challenges (4 per chapter across all 19 chapters)</span>
              </div>
            </button>
          )}

          {matchingLessons.length > 0 && (
            <div className="search-group-label">Lessons</div>
          )}
          {matchingLessons.map((item) => (
            <button
              key={item.lesson.id}
              type="button"
              className="search-res-item"
              onClick={() => {
                onNavigate(item.route);
                onClose();
              }}
            >
              <BookOpen size={15} />
              <div>
                <strong>
                  Ch {String(item.chapterNum).padStart(2, '0')}: {item.lesson.title}
                </strong>
                <span>{item.lesson.subtitle}</span>
              </div>
            </button>
          ))}

          {matchingCheats.length > 0 && (
            <div className="search-group-label">Cheat Sheet Snippets</div>
          )}
          {matchingCheats.map((c) => (
            <button
              key={c.id}
              type="button"
              className="search-res-item"
              onClick={() => {
                onClose();
                onOpenCheatSheet();
              }}
            >
              <BookMarked size={15} />
              <div>
                <strong>{c.title}</strong>
                <span>Ch {c.chapter ?? 1} · {c.category}</span>
              </div>
            </button>
          ))}

          {matchingLessons.length === 0 && matchingCheats.length === 0 && (
            <div className="inspector-empty" style={{ padding: '1rem' }}>
              No results found for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
