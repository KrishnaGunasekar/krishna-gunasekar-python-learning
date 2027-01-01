import React from 'react';
import { BookOpen, CheckCircle2, Map, ShieldCheck, Trophy, X } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activeRoute: string;
  solvedIds: string[];
  solvedBoss: boolean;
  solvedFinalCount: number;
  onNavigate: (hashRoute: string) => void;
}

export const CourseMenuDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  activeRoute,
  solvedIds,
  solvedBoss,
  solvedFinalCount,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Course Menu">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow">Curriculum</div>
            <h2>Python Mastery (19 Chapters)</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <button
            type="button"
            className={`drawer-roadmap-btn ${activeRoute === '/roadmap' ? 'active' : ''}`}
            onClick={() => {
              onNavigate('/roadmap');
              onClose();
            }}
          >
            <Map size={16} />
            <div>
              <strong>Full 19-Chapter Course Plan</strong>
              <span>Browse all chapters, topics &amp; visualizers</span>
            </div>
          </button>

          <button
            type="button"
            className={`drawer-roadmap-btn boss-nav ${activeRoute === '/final-assessment' ? 'active' : ''}`}
            onClick={() => {
              onNavigate('/final-assessment');
              onClose();
            }}
          >
            <ShieldCheck size={16} />
            <div>
              <strong>Hard Final Coding Assessment</strong>
              <span>76 Programming Problems · {solvedFinalCount}/76 Passed</span>
            </div>
          </button>

          {ALL_CHAPTERS.map((ch) => (
            <div key={ch.number} className="drawer-ch-group">
              <div className="drawer-section-label">
                Ch {String(ch.number).padStart(2, '0')} · {ch.title}
              </div>
              <div className="drawer-lesson-list">
                {ch.lessons.map((l) => {
                  const route = `/chapter-${ch.number}/${l.slug}`;
                  const isActive = activeRoute === route;
                  const isSolved = solvedIds.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      className={`drawer-lesson-item ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        onNavigate(route);
                        onClose();
                      }}
                    >
                      <span className="drawer-num">{l.lessonNumber}</span>
                      <div className="drawer-lesson-text">
                        <strong>{l.title}</strong>
                        <span>{l.duration} · {l.steps.length} steps</span>
                      </div>
                      {isSolved && <CheckCircle2 size={15} className="solved-icon" />}
                    </button>
                  );
                })}
                {ch.number === 1 && (
                  <button
                    type="button"
                    className={`drawer-lesson-item boss ${activeRoute === '/chapter-1/boss' ? 'active' : ''}`}
                    onClick={() => {
                      onNavigate('/chapter-1/boss');
                      onClose();
                    }}
                  >
                    <span className="drawer-num boss">
                      <Trophy size={13} />
                    </span>
                    <div className="drawer-lesson-text">
                      <strong>Chapter 1 Boss Challenge</strong>
                      <span>Puzzle + Invoice Calculator · +100 XP</span>
                    </div>
                    {solvedBoss && <CheckCircle2 size={15} className="solved-icon" />}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="drawer-footer">
          <BookOpen size={14} />
          <span>All 19 chapters + Hard Final Assessment unlocked</span>
        </div>
      </aside>
    </div>
  );
};
