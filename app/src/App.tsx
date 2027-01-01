import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  Clock,
  Flame,
  Info,
  Layers,
  Map,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Signal,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_CHAPTERS, findLessonByRoute } from './data/allChapters';
import { BossChallengeView } from './components/BossChallengeView';
import { CheatSheetDrawer } from './components/CheatSheetDrawer';
import { CourseMenuDrawer } from './components/CourseMenuDrawer';
import { InteractiveDiagramEngine } from './components/diagrams/InteractiveDiagramEngine';
import { Lesson1Diagram } from './components/diagrams/Lesson1Diagram';
import { Lesson2Diagram } from './components/diagrams/Lesson2Diagram';
import { Lesson3Diagram } from './components/diagrams/Lesson3Diagram';
import { FinalAssessmentView } from './components/FinalAssessmentView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { InlineCodeText } from './components/InlineCodeText';
import { MasteryModal } from './components/MasteryModal';
import { PredictQuizCard } from './components/PredictQuizCard';
import { PythonLab } from './components/PythonLab';
import { RoadmapView } from './components/RoadmapView';
import {
  fireCelebration,
  getRank,
  loadProgress,
  playChime,
  saveProgress,
  type UserProgress,
} from './utils/gamification';
import { warmPyodide } from './utils/pyodideRunner';

const DEFAULT_ROUTE = '/chapter-1/what-is-python';

function parseHashRoute(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return DEFAULT_ROUTE;
  return raw;
}

export function App() {
  const [route, setRoute] = useState<string>(parseHashRoute);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [replayKey, setReplayKey] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [cheatOpen, setCheatOpen] = useState<boolean>(false);
  const [masteryOpen, setMasteryOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [labFocusMode, setLabFocusMode] = useState<boolean>(false);
  const [xpToast, setXpToast] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return JSON.parse(localStorage.getItem('pym:theme') || '"light"') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Pre-warm Pyodide in background after initial render
  useEffect(() => {
    const t = window.setTimeout(() => warmPyodide(), 1400);
    return () => window.clearTimeout(t);
  }, []);

  const showToast = useCallback((msg: string) => {
    setXpToast(msg);
    window.setTimeout(() => {
      setXpToast((cur) => (cur === msg ? null : cur));
    }, 2400);
  }, []);

  const updateProgress = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const navigate = useCallback((nextRoute: string) => {
    window.location.hash = `#${nextRoute}`;
    setRoute(nextRoute);
    setStepIndex(0);
    setIsPlaying(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      setStepIndex(0);
      setIsPlaying(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('pym:theme', JSON.stringify(theme));
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const isRoadmap = route === '/roadmap';
  const isBoss = route === '/chapter-1/boss';
  const isFinalAssessment = route === '/final-assessment';

  const resolved = useMemo(() => {
    return (
      findLessonByRoute(route) ?? {
        chapter: ALL_CHAPTERS[0],
        lessonIndex: 0,
      }
    );
  }, [route]);

  const activeChapter = resolved.chapter;
  const activeLesson = activeChapter.lessons[resolved.lessonIndex] ?? activeChapter.lessons[0];
  const steps = activeLesson.steps;
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];

  // Award +10 XP once when a step is visited
  useEffect(() => {
    if (isRoadmap || isBoss || isFinalAssessment) return;
    const stepKey = `${activeLesson.id}:${currentStep.id}`;
    if (!progress.completedSteps.includes(stepKey)) {
      updateProgress((prev) => {
        if (prev.completedSteps.includes(stepKey)) return prev;
        return {
          ...prev,
          xp: prev.xp + 10,
          completedSteps: [...prev.completedSteps, stepKey],
        };
      });
    }
  }, [isRoadmap, isBoss, isFinalAssessment, activeLesson.id, currentStep.id, progress.completedSteps, updateProgress]);

  useEffect(() => {
    if (!isPlaying || isRoadmap || isBoss || isFinalAssessment) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, isRoadmap, isBoss, isFinalAssessment, steps.length]);

  // Global keyboard shortcuts (Ctrl+K search, arrow keys, R, Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (isRoadmap || isBoss || isFinalAssessment || searchOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || target?.closest('.cm-editor')) return;

      if (e.key === 'ArrowRight') {
        setStepIndex((p) => Math.min(steps.length - 1, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((p) => Math.max(0, p - 1));
      } else if (e.key === 'r' || e.key === 'R') {
        setReplayKey((k) => k + 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isRoadmap, isBoss, isFinalAssessment, searchOpen, steps.length]);

  const handleQuizSolved = (quizKey: string) => {
    if (progress.solvedQuizzes.includes(quizKey)) return;
    updateProgress((prev) => ({
      ...prev,
      xp: prev.xp + 15,
      solvedQuizzes: [...prev.solvedQuizzes, quizKey],
    }));
    playChime('success', progress.soundEnabled);
    fireCelebration('small');
    showToast('+15 XP · Prediction Correct!');
  };

  const handleSolutionPeeked = (lessonId: string) => {
    if (progress.peekedSolutions.includes(lessonId)) return;
    updateProgress((prev) => ({
      ...prev,
      peekedSolutions: [...prev.peekedSolutions, lessonId],
    }));
  };

  const handleChallengeSolved = (lessonId: string) => {
    if (progress.solvedChallenges.includes(lessonId)) {
      playChime('success', progress.soundEnabled);
      fireCelebration('small');
      return;
    }
    const peeked = progress.peekedSolutions.includes(lessonId);
    const earned = lessonId.startsWith('fa-') ? 150 : peeked ? 30 : 50;
    updateProgress((prev) => ({
      ...prev,
      xp: prev.xp + earned,
      solvedChallenges: [...prev.solvedChallenges, lessonId],
    }));
    playChime('success', progress.soundEnabled);
    fireCelebration('big');
    showToast(`+${earned} XP · ${lessonId.startsWith('fa-') ? 'Exam Problem Passed!' : 'Challenge Solved!'}`);
  };

  const handleParsonsSolved = (id: string) => {
    if (progress.solvedParsons.includes(id)) return;
    updateProgress((prev) => ({
      ...prev,
      xp: prev.xp + 25,
      solvedParsons: [...prev.solvedParsons, id],
    }));
    playChime('success', progress.soundEnabled);
    fireCelebration('small');
    showToast('+25 XP · Execution Order Mastered!');
  };

  const handleBossSolved = (id: string) => {
    if (progress.solvedBosses.includes(id)) {
      playChime('success', progress.soundEnabled);
      fireCelebration('big');
      return;
    }
    updateProgress((prev) => ({
      ...prev,
      xp: prev.xp + 100,
      solvedBosses: [...prev.solvedBosses, id],
      badges: prev.badges.includes('ch1') ? prev.badges : [...prev.badges, 'ch1'],
    }));
    playChime('success', progress.soundEnabled);
    fireCelebration('big');
    showToast('+100 XP · Chapter 1 Badge Unlocked!');
  };

  const handleResetProgress = () => {
    localStorage.removeItem('pym:progress:v1');
    const fresh = loadProgress();
    setProgress(fresh);
    showToast('Progress reset');
  };

  const nextLessonInChapter = activeChapter.lessons[resolved.lessonIndex + 1];
  const nextChapter = ALL_CHAPTERS.find((c) => c.number === activeChapter.number + 1);
  const { current: currentRank } = getRank(progress.xp);
  const currentQuizKey = `${activeLesson.id}:${currentStep.id}`;
  const solvedFinalCount = progress.solvedChallenges.filter((id) => id.startsWith('fa-')).length;
  const stepPct =
    isRoadmap || isBoss || isFinalAssessment
      ? 100
      : Math.round(((stepIndex + 1) / Math.max(1, steps.length)) * 100);

  return (
    <div className="app-shell">
      {xpToast && <div className="xp-toast">{xpToast}</div>}

      <header className="top-bar">
        <div className="top-progress-line" style={{ width: `${stepPct}%` }} />
        <div className="top-bar-left">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open course menu"
            title="Course menu (All 18 chapters)"
          >
            <Menu size={18} />
          </button>
          <button type="button" className="brand-btn" onClick={() => navigate(DEFAULT_ROUTE)}>
            <span className="brand-mark">py</span>
            <span className="brand-name">Python Mastery</span>
          </button>
        </div>

        <div className="creator-badge" title="Designed and built by Krishna Gunasekar">
          <span className="creator-pulse" aria-hidden="true" />
          <span className="creator-prefix">Designed &amp; built by</span>
          <span className="creator-name">Krishna Gunasekar</span>
        </div>

        <div className="top-bar-right">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search course"
            title="Search (Ctrl+K)"
          >
            <Search size={16} />
          </button>

          <button
            type="button"
            className="hud-pill"
            onClick={() => setMasteryOpen(true)}
            title="Open Mastery Profile & Certificate"
          >
            <Trophy size={14} style={{ color: currentRank.color }} />
            <span className="hud-xp">{progress.xp} XP</span>
            <span className="hud-rank">{currentRank.title}</span>
            <span className="hud-streak">
              <Flame size={13} /> {progress.streak}d
            </span>
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${isFinalAssessment ? 'active' : ''}`}
            onClick={() => navigate('/final-assessment')}
            title="Hard-Level Final Coding Assessment"
          >
            <ShieldCheck size={15} />
            <span className="hide-sm">Final Exam ({solvedFinalCount}/76)</span>
          </button>

          <button
            type="button"
            className="nav-pill-btn"
            onClick={() => setCheatOpen(true)}
            title="Quick Reference Cheat Sheet"
          >
            <BookMarked size={15} />
            <span className="hide-sm">Cheat Sheet</span>
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${isRoadmap ? 'active' : ''}`}
            onClick={() => navigate(isRoadmap ? DEFAULT_ROUTE : '/roadmap')}
          >
            <Map size={15} />
            <span className="hide-sm">{isRoadmap ? 'Lessons' : '19-Ch Plan'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() =>
              updateProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
            }
            aria-label="Toggle sound effects"
            title={progress.soundEnabled ? 'Mute chimes' : 'Enable chimes'}
          >
            {progress.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle theme"
            title="Switch theme"
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </header>

      <CourseMenuDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeRoute={route}
        solvedIds={progress.solvedChallenges}
        solvedBoss={progress.solvedBosses.includes('ch1-boss')}
        solvedFinalCount={solvedFinalCount}
        onNavigate={navigate}
      />

      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenCheatSheet={() => setCheatOpen(true)}
      />

      <CheatSheetDrawer isOpen={cheatOpen} onClose={() => setCheatOpen(false)} />

      <MasteryModal
        isOpen={masteryOpen}
        onClose={() => setMasteryOpen(false)}
        progress={progress}
        onUpdateName={(name) => updateProgress((prev) => ({ ...prev, learnerName: name }))}
        onImportProgress={(next) => {
          saveProgress(next);
          setProgress(next);
        }}
        onResetProgress={handleResetProgress}
      />

      {isRoadmap ? (
        <RoadmapView onNavigate={navigate} />
      ) : isFinalAssessment ? (
        <FinalAssessmentView
          solvedProblems={progress.solvedChallenges}
          theme={theme}
          onProblemSolved={handleChallengeSolved}
        />
      ) : isBoss ? (
        <BossChallengeView
          solvedParsons={progress.solvedParsons.includes('ch1-parsons')}
          solvedBoss={progress.solvedBosses.includes('ch1-boss')}
          theme={theme}
          onParsonsSolved={handleParsonsSolved}
          onBossSolved={handleBossSolved}
          onSolutionPeeked={handleSolutionPeeked}
        />
      ) : (
        <div className={`lesson-layout ${labFocusMode ? 'lab-focus' : ''}`}>
          <main className="lesson-main">
            <div className="lesson-header">
              <div className="lesson-breadcrumb">
                {String(activeChapter.number).padStart(2, '0')}. {activeChapter.title} / Lesson{' '}
                {activeLesson.lessonNumber} of {activeChapter.lessons.length}
              </div>
              <div className="lesson-title-row">
                <h1>{activeLesson.title}</h1>
                <div className="lesson-badges">
                  <span className="meta-badge">
                    <Clock size={13} /> {activeLesson.duration}
                  </span>
                  <span className="meta-badge">
                    <Signal size={13} /> {activeLesson.level}
                  </span>
                  <span className="meta-badge">
                    <Layers size={13} /> {steps.length} steps
                  </span>
                </div>
              </div>
              <p className="lesson-subtitle">{activeLesson.subtitle}</p>

              <details className="learn-details">
                <summary>
                  <Check size={13} className="learn-check" />
                  <span>What you’ll learn in this lesson ({activeLesson.youWillLearn.length} outcomes)</span>
                </summary>
                <ul className="learn-list">
                  {activeLesson.youWillLearn.map((item) => (
                    <li key={item}>
                      <Check size={14} className="learn-check" />
                      <span>
                        <InlineCodeText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            {!labFocusMode && (
              <div className="diagram-card">
                <div className="diagram-top-bar">
                  <div className="stepper-pills">
                    {steps.map((s, idx) => {
                      const isActive = idx === stepIndex;
                      const isDone = idx < stepIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          className={`step-pill ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                          onClick={() => {
                            setStepIndex(idx);
                            setIsPlaying(false);
                          }}
                        >
                          <span className="step-num">{s.id}</span>
                          {isActive && <span className="step-label">{s.shortTitle}</span>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="diagram-controls">
                    <button
                      type="button"
                      className="ctrl-btn"
                      onClick={() => setReplayKey((k) => k + 1)}
                      title="Replay this step (R)"
                    >
                      <RotateCcw size={14} /> Replay
                    </button>
                    <button
                      type="button"
                      className={`ctrl-btn ${isPlaying ? 'active' : ''}`}
                      onClick={() => setIsPlaying((p) => !p)}
                      title="Play / Pause auto-step (Space)"
                    >
                      {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                      {isPlaying ? 'Pause' : 'Auto-step'}
                    </button>
                  </div>
                </div>

                {activeLesson.id === 'ch1-l1' ? (
                  <Lesson1Diagram step={currentStep.id} isPlaying={isPlaying} />
                ) : activeLesson.id === 'ch1-l2' ? (
                  <Lesson2Diagram step={currentStep.id} isPlaying={isPlaying} replayKey={replayKey} />
                ) : activeLesson.id === 'ch1-l3' ? (
                  <Lesson3Diagram step={currentStep.id} />
                ) : currentStep.visual ? (
                  <InteractiveDiagramEngine visual={currentStep.visual} replayKey={replayKey} />
                ) : null}
              </div>
            )}

            <PythonLab
              presets={activeLesson.presets}
              challenge={activeLesson.challenge}
              lessonId={activeLesson.id}
              theme={theme}
              isExpanded={labFocusMode}
              onToggleExpand={() => setLabFocusMode((v) => !v)}
              onChallengeSolved={handleChallengeSolved}
              onSolutionPeeked={handleSolutionPeeked}
            />
          </main>

          {!labFocusMode && (
            <aside className="lesson-sidebar">
              <div className="sidebar-card pinned">
                <div className="sidebar-top-meta">
                  <span className="step-counter">
                    Step {stepIndex + 1} / {steps.length}
                  </span>
                  <span className="step-tag">{currentStep.tag}</span>
                </div>

                <div className="sidebar-scroll-body">
                  <h2 className="sidebar-title">{currentStep.title}</h2>

                  <div className="sidebar-body">
                    {currentStep.body.map((para, i) => (
                      <p key={i}>
                        <InlineCodeText text={para} />
                      </p>
                    ))}
                  </div>

                  {currentStep.analogy && (
                    <div className="analogy-box">
                      <div className="analogy-label">Real-World Analogy</div>
                      <p>
                        <InlineCodeText text={currentStep.analogy} />
                      </p>
                    </div>
                  )}

                  {currentStep.keyPoints && currentStep.keyPoints.length > 0 && (
                    <div className="key-points-box">
                      <div className="kp-label">Key Takeaways</div>
                      <ul>
                        {currentStep.keyPoints.map((kp, i) => (
                          <li key={i}>
                            <InlineCodeText text={kp} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentStep.commonMistake && (
                    <div className="mistake-box">
                      <div className="kp-label">Watch Out (Beginner Trap)</div>
                      <p>
                        <InlineCodeText text={currentStep.commonMistake} />
                      </p>
                    </div>
                  )}

                  {currentStep.codeSnippet && (
                    <pre className="sidebar-code">
                      <code>{currentStep.codeSnippet}</code>
                    </pre>
                  )}

                  {currentStep.predictQuiz && (
                    <PredictQuizCard
                      key={currentQuizKey}
                      quizKey={currentQuizKey}
                      quiz={currentStep.predictQuiz}
                      alreadySolved={progress.solvedQuizzes.includes(currentQuizKey)}
                      onSolved={handleQuizSolved}
                    />
                  )}

                  <div className="good-to-know">
                    <Info size={16} className="gtk-icon" />
                    <div>
                      <div className="gtk-label">Good to know</div>
                      <p>
                        <InlineCodeText text={currentStep.goodToKnow} />
                      </p>
                    </div>
                  </div>

                  <div className="what-changed">
                    <div className="wc-label">What changed</div>
                    <ul>
                      {currentStep.whatChanged.map((item, idx) => (
                        <li key={idx}>
                          <span className={`wc-sym ${item.type}`}>
                            {item.type === 'add' ? '+' : item.type === 'update' ? '↻' : '★'}
                          </span>
                          <span>{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="sidebar-nav">
                  <button
                    type="button"
                    className="nav-btn secondary"
                    disabled={stepIndex === 0}
                    onClick={() => {
                      setStepIndex((p) => Math.max(0, p - 1));
                      setIsPlaying(false);
                    }}
                  >
                    <ArrowLeft size={15} /> Back
                  </button>

                  {stepIndex < steps.length - 1 ? (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() => {
                        setStepIndex((p) => Math.min(steps.length - 1, p + 1));
                        setIsPlaying(false);
                      }}
                    >
                      Next: {steps[stepIndex + 1].shortTitle} <ArrowRight size={15} />
                    </button>
                  ) : nextLessonInChapter ? (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() => navigate(`/chapter-${activeChapter.number}/${nextLessonInChapter.slug}`)}
                    >
                      Lesson {nextLessonInChapter.lessonNumber} <ArrowRight size={15} />
                    </button>
                  ) : activeChapter.number === 1 ? (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() => navigate('/chapter-1/boss')}
                    >
                      <Trophy size={15} /> Boss Challenge <ArrowRight size={15} />
                    </button>
                  ) : nextChapter ? (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() =>
                        navigate(`/chapter-${nextChapter.number}/${nextChapter.lessons[0].slug}`)
                      }
                    >
                      Ch {nextChapter.number}: {nextChapter.title.split(' ')[0]} <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() => navigate('/final-assessment')}
                    >
                      <ShieldCheck size={15} /> Final Exam <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
