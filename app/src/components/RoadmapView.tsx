import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';
import { ROADMAP_CHAPTERS } from '../data/roadmap';
import type { RoadmapChapter } from '../types/course';

interface Props {
  onNavigate: (route: string) => void;
}

const PHASES: Array<'All' | RoadmapChapter['phase']> = [
  'All',
  'Foundations',
  'Data & Flow',
  'Functions & Architecture',
  'Object-Oriented Python',
  'Production & Concurrency',
];

export const RoadmapView: React.FC<Props> = ({ onNavigate }) => {
  const [phaseFilter, setPhaseFilter] = useState<'All' | RoadmapChapter['phase']>('All');

  const filtered =
    phaseFilter === 'All'
      ? ROADMAP_CHAPTERS
      : ROADMAP_CHAPTERS.filter((c) => c.phase === phaseFilter);

  const openChapter = (num: number) => {
    const ch = ALL_CHAPTERS.find((c) => c.number === num);
    if (ch && ch.lessons[0]) {
      onNavigate(`/chapter-${num}/${ch.lessons[0].slug}`);
    }
  };

  return (
    <div className="roadmap-page">
      <div className="roadmap-hero">
        <div className="roadmap-eyebrow">Complete 19-Chapter Interactive Course</div>
        <h1>From Non-Python Professional to Python Expert</h1>
        <p>
          Designed like <em>Designed to Scale</em>, powered by real in-browser Python 3 (Pyodide) and
          static-hosted for GitHub Pages. Every chapter pairs step-by-step animated mental models with
          hands-on drills from your 153-program cookbook.
        </p>
        <div className="roadmap-hero-actions">
          <button type="button" className="btn-primary" onClick={() => openChapter(1)}>
            Start Chapter 1 <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="btn-check"
            onClick={() => onNavigate('/final-assessment')}
          >
            <ShieldCheck size={16} /> Hard Final Coding Assessment
          </button>
          <span className="roadmap-stat">19 Chapters · All Live · 76 Hard Exam Problems</span>
        </div>
      </div>

      <div className="phase-filters">
        {PHASES.map((phase) => (
          <button
            key={phase}
            type="button"
            className={`phase-pill ${phaseFilter === phase ? 'active' : ''}`}
            onClick={() => setPhaseFilter(phase)}
          >
            {phase}
          </button>
        ))}
      </div>

      <div className="roadmap-grid">
        {filtered.map((ch) => (
          <article key={ch.number} className="roadmap-card live">
            <div className="roadmap-card-head">
              <span className="ch-num">Chapter {String(ch.number).padStart(2, '0')}</span>
              <span className="ch-status live">
                <CheckCircle2 size={13} /> Interactive
              </span>
            </div>
            <h3>{ch.title}</h3>
            <div className="ch-phase">{ch.phase}</div>
            <p className="ch-summary">{ch.summary}</p>

            <div className="ch-meta-block">
              <div>
                <span className="meta-k">PDF 1 Concepts:</span> {ch.pdf1Topics}
              </div>
              <div>
                <span className="meta-k">PDF 2 Labs:</span> {ch.pdf2Programs}
              </div>
            </div>

            <div className="ch-viz-list">
              <div className="viz-label">
                <Layers size={13} /> Interactive Visualizers
              </div>
              <ul>
                {ch.interactiveVisualizers.map((v) => (
                  <li key={v}>
                    <Sparkles size={11} /> {v}
                  </li>
                ))}
              </ul>
            </div>

            <button type="button" className="ch-launch-btn" onClick={() => openChapter(ch.number)}>
              Open Chapter {ch.number} <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
