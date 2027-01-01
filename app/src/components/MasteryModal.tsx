import React, { useRef, useState } from 'react';
import { Award, Download, Flame, Printer, RotateCcw, Trophy, Upload, X } from 'lucide-react';
import { getRank, RANKS, type UserProgress } from '../utils/gamification';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateName: (name: string) => void;
  onImportProgress: (next: UserProgress) => void;
  onResetProgress: () => void;
}

export const MasteryModal: React.FC<Props> = ({
  isOpen,
  onClose,
  progress,
  onUpdateName,
  onImportProgress,
  onResetProgress,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const { current, next } = getRank(progress.xp);
  const pctToNext = next
    ? Math.min(100, Math.round(((progress.xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;

  const finalSolvedCount = progress.solvedChallenges.filter((id) => id.startsWith('fa-')).length;
  const ch1Mastered = progress.solvedBosses.includes('ch1-boss') || finalSolvedCount >= 76;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'python-mastery-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProgress;
        if (typeof parsed.xp === 'number') {
          onImportProgress(parsed);
          setImportMsg('Progress restored!');
        }
      } catch {
        setImportMsg('Invalid progress file.');
      }
    };
    reader.readAsText(file);
  };

  const handlePrintCert = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Mastery Profile">
        <div className="modal-header">
          <div className="modal-title-wrap">
            <Trophy size={20} className="trophy-icon" />
            <h2>Your Python Mastery Profile</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="mastery-stats-row">
          <div className="m-stat">
            <span className="m-val">{progress.xp} XP</span>
            <span className="m-lbl">Total Experience</span>
          </div>
          <div className="m-stat">
            <span className="m-val" style={{ color: current.color }}>{current.title}</span>
            <span className="m-lbl">Current Rank</span>
          </div>
          <div className="m-stat">
            <span className="m-val">
              <Flame size={16} style={{ color: '#d97706', verticalAlign: 'text-bottom' }} /> {progress.streak}d
            </span>
            <span className="m-lbl">Daily Streak</span>
          </div>
          <div className="m-stat">
            <span className="m-val">{progress.solvedChallenges.length}/3</span>
            <span className="m-lbl">Ch 1 Labs</span>
          </div>
        </div>

        <div className="rank-bar-wrap">
          <div className="rank-bar-head">
            <span>Rank Progress</span>
            <span>{next ? `${next.minXp - progress.xp} XP to ${next.title}` : 'Max Rank Reached!'}</span>
          </div>
          <div className="rank-bar-track">
            <div className="rank-bar-fill" style={{ width: `${pctToNext}%`, background: current.color }} />
          </div>
          <div className="rank-ladder">
            {RANKS.map((r) => (
              <span key={r.title} className={`rank-chip ${progress.xp >= r.minXp ? 'unlocked' : ''}`}>
                {r.title} ({r.minXp})
              </span>
            ))}
          </div>
        </div>

        {/* Certificate Section */}
        <div className={`cert-box ${ch1Mastered ? 'unlocked' : 'locked'}`}>
          <div className="cert-head">
            <Award size={18} />
            <div>
              <strong>Chapter 1 Foundations Certificate</strong>
              <span>
                {ch1Mastered
                  ? 'Unlocked! Enter your name and print/save as PDF.'
                  : 'Complete the Chapter 1 Boss Challenge to unlock your certificate.'}
              </span>
            </div>
          </div>
          {ch1Mastered && (
            <div className="cert-form">
              <input
                type="text"
                placeholder="Your Full Name for Certificate"
                value={progress.learnerName}
                onChange={(e) => onUpdateName(e.target.value)}
              />
              <button type="button" className="btn-primary" onClick={handlePrintCert}>
                <Printer size={14} /> Print / Save PDF
              </button>
            </div>
          )}
          {ch1Mastered && (
            <div className="printable-cert">
              <div className="cert-border">
                <div className="cert-logo">Python Mastery Interactive Course</div>
                <h3>Certificate of Milestone Completion</h3>
                <p>Awarded to</p>
                <div className="cert-name">{progress.learnerName || 'Python Learner'}</div>
                <p>
                  for mastering <strong>Chapter 1: Python Overview &amp; Execution Model</strong> ({progress.xp} XP)
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Backup / Restore Progress */}
        <div className="modal-footer-actions">
          <button type="button" className="btn-reset" onClick={handleExport}>
            <Download size={14} /> Export Progress
          </button>
          <button type="button" className="btn-reset" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> Import Progress
          </button>
          <button
            type="button"
            className="btn-reset"
            onClick={() => {
              if (window.confirm('Reset all XP, streaks, and solved challenges?')) {
                onResetProgress();
              }
            }}
          >
            <RotateCcw size={14} /> Reset All
          </button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={handleImport} />
          {importMsg && <span className="import-msg">{importMsg}</span>}
        </div>
      </div>
    </div>
  );
};
