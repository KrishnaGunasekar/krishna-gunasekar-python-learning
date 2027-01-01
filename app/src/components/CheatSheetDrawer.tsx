import React, { useState } from 'react';
import { BookMarked, Copy, Check, Search, X } from 'lucide-react';
import { ALL_CHEATSHEET_ITEMS } from '../data/allChapters';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filtered = ALL_CHEATSHEET_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.snippet.toLowerCase().includes(query.toLowerCase())
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="drawer-backdrop right" onClick={onClose}>
      <aside className="drawer-panel right" onClick={(e) => e.stopPropagation()} aria-label="Pocket Cheat Sheet">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow">Quick Reference</div>
            <h2>All 18 Chapters Cheat Sheet</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close cheat sheet">
            <X size={18} />
          </button>
        </div>

        <div className="cheat-search">
          <Search size={15} />
          <input
            type="text"
            placeholder="Filter snippets (e.g. f-string, dis, type)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="drawer-body">
          {filtered.map((item) => (
            <div key={item.id} className="cheat-card">
              <div className="cheat-card-head">
                <span className="cheat-cat">Ch {item.chapter ?? 1} · {item.category}</span>
                <button
                  type="button"
                  className="cheat-copy"
                  onClick={() => handleCopy(item.id, item.snippet)}
                  title="Copy snippet"
                >
                  {copiedId === item.id ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === item.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <h4>{item.title}</h4>
              <pre className="cheat-pre">
                <code>{item.snippet}</code>
              </pre>
              <p className="cheat-note">{item.note}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="inspector-empty">No matching snippets found.</div>
          )}
        </div>

        <div className="drawer-footer">
          <BookMarked size={14} />
          <span>New cheat sheet cards unlock as you complete chapters.</span>
        </div>
      </aside>
    </div>
  );
};
