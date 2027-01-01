import React, { useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Award,
  CheckCircle2,
  Clock,
  HelpCircle,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { FINAL_ASSESSMENT_PROBLEMS } from '../data/finalAssessment';
import { translatePythonError } from '../utils/errorTranslator';
import { runTestSuite, type TestCaseResult } from '../utils/pyodideRunner';
import { InlineCodeText } from './InlineCodeText';

interface Props {
  solvedProblems: string[];
  theme: 'light' | 'dark';
  onProblemSolved: (problemId: string) => void;
}

export const FinalAssessmentView: React.FC<Props> = ({
  solvedProblems,
  theme,
  onProblemSolved,
}) => {
  const [chapterFilter, setChapterFilter] = useState<number>(0); // 0 = All 72
  const [activeId, setActiveId] = useState<string>(FINAL_ASSESSMENT_PROBLEMS[0].id);

  const visibleProblems =
    chapterFilter === 0
      ? FINAL_ASSESSMENT_PROBLEMS
      : FINAL_ASSESSMENT_PROBLEMS.filter((p) => p.chapter === chapterFilter);

  const problem =
    visibleProblems.find((p) => p.id === activeId) ?? visibleProblems[0] ?? FINAL_ASSESSMENT_PROBLEMS[0];

  const [codeMap, setCodeMap] = useState<Record<string, string>>(() =>
    Object.fromEntries(FINAL_ASSESSMENT_PROBLEMS.map((p) => [p.id, p.starterCode]))
  );
  const [isRunning, setIsRunning] = useState(false);
  const [resultsMap, setResultsMap] = useState<
    Record<string, { allPassed: boolean; results: TestCaseResult[]; setupError: string | null }>
  >({});
  const [showHint, setShowHint] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);

  useEffect(() => {
    setShowHint(false);
  }, [problem.id]);

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  const activeCode = codeMap[problem.id] ?? problem.starterCode;
  const activeRun = resultsMap[problem.id];
  const passedCount = FINAL_ASSESSMENT_PROBLEMS.filter((p) => solvedProblems.includes(p.id)).length;
  const allComplete = passedCount === FINAL_ASSESSMENT_PROBLEMS.length;

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRunTests = async () => {
    setIsRunning(true);
    try {
      const res = await runTestSuite(activeCode, problem.testCases);
      setResultsMap((prev) => ({ ...prev, [problem.id]: res }));
      if (res.allPassed) {
        onProblemSolved(problem.id);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const friendlyErr = activeRun?.setupError ? translatePythonError(activeRun.setupError) : null;

  return (
    <div className="fa-page">
      <div className="fa-hero">
        <div>
          <div className="fa-eyebrow">
            <ShieldCheck size={15} /> Hard-Level Final Assessment · Programming Only
          </div>
          <h1>Python Mastery Final Coding Exam</h1>
          <p>
            76 hard &amp; expert programming problems (4 per chapter across all 19 chapters) verified
            live in Python 3. Filter by chapter or tackle the full suite.
          </p>
        </div>
        <div className="fa-hero-right">
          <div className="fa-score-pill">
            <strong>{passedCount} / {FINAL_ASSESSMENT_PROBLEMS.length}</strong> Passed
          </div>
          <button
            type="button"
            className={`ctrl-btn ${timerActive ? 'active' : ''}`}
            onClick={() => setTimerActive((v) => !v)}
          >
            <Clock size={14} /> {timerActive ? formatTimer(secondsLeft) : 'Start 90m Timer'}
          </button>
        </div>
      </div>

      <div className="fa-ch-filters">
        <button
          type="button"
          className={`phase-pill ${chapterFilter === 0 ? 'active' : ''}`}
          onClick={() => setChapterFilter(0)}
        >
          All 19 Chapters ({passedCount}/76)
        </button>
        {Array.from({ length: 19 }, (_, i) => i + 1).map((chNum) => {
          const chSolved = FINAL_ASSESSMENT_PROBLEMS.filter(
            (p) => p.chapter === chNum && solvedProblems.includes(p.id)
          ).length;
          return (
            <button
              key={chNum}
              type="button"
              className={`phase-pill ${chapterFilter === chNum ? 'active' : ''} ${chSolved === 4 ? 'ch-done' : ''}`}
              onClick={() => setChapterFilter(chNum)}
            >
              Ch {chNum} ({chSolved}/4)
            </button>
          );
        })}
      </div>

      {allComplete && (
        <div className="boss-unlocked-banner">
          <Award size={20} />
          <span>
            <strong>Expert Certification Unlocked!</strong> You passed all 76 programming
            problems. Open your Mastery Profile in the top bar to print your certificate.
          </span>
        </div>
      )}

      <div className="fa-grid">
        {/* Left: Problem List */}
        <aside className="fa-list">
          {visibleProblems.map((p) => {
            const solved = solvedProblems.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`fa-item ${p.id === problem.id ? 'active' : ''} ${solved ? 'solved' : ''}`}
                onClick={() => setActiveId(p.id)}
              >
                <span className="fa-num">{p.number}</span>
                <div className="fa-item-text">
                  <strong>{p.title}</strong>
                  <span>Ch {p.chapter} · {p.difficulty} · {p.topics.slice(0, 2).join(', ')}</span>
                </div>
                {solved && <CheckCircle2 size={15} className="solved-icon" />}
              </button>
            );
          })}
        </aside>

        {/* Right: Active Coding Problem */}
        <section className="fa-workspace">
          <div className="fa-problem-card">
            <div className="fa-prob-head">
              <span className="fa-diff">{problem.difficulty}</span>
              <div className="fa-topics">
                {problem.topics.map((t) => (
                  <span key={t} className="fa-topic-chip">{t}</span>
                ))}
              </div>
            </div>
            <h2>
              {problem.number}. {problem.title}
            </h2>
            <p className="fa-prompt">
              <InlineCodeText text={problem.prompt} />
            </p>
            <ul className="fa-constraints">
              {problem.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <div className="challenge-helpers" style={{ marginTop: '0.6rem' }}>
              <button type="button" className="text-btn" onClick={() => setShowHint((v) => !v)}>
                <HelpCircle size={13} /> {showHint ? 'Hide Hint' : 'Hint'}
              </button>
              <button
                type="button"
                className="text-btn"
                onClick={() =>
                  setCodeMap((prev) => ({ ...prev, [problem.id]: problem.solutionCode }))
                }
              >
                Load Reference Solution
              </button>
            </div>
            {showHint && (
              <div className="challenge-hint">
                💡 <InlineCodeText text={problem.hint} />
              </div>
            )}
          </div>

          <div className="fa-editor-card">
            <div className="cm-shell">
              <CodeMirror
                value={activeCode}
                height="auto"
                minHeight="210px"
                maxHeight="380px"
                extensions={[python()]}
                theme={theme === 'dark' ? oneDark : 'light'}
                onChange={(val) => setCodeMap((prev) => ({ ...prev, [problem.id]: val }))}
              />
            </div>

            <div className="lab-actions">
              <button type="button" className="btn-check" onClick={handleRunTests} disabled={isRunning}>
                {isRunning ? <Loader2 size={14} className="spin" /> : <Play size={14} />}
                {isRunning ? 'Running Test Suite...' : 'Run & Verify Test Suite (+150 XP)'}
              </button>
              <button
                type="button"
                className="btn-reset"
                onClick={() =>
                  setCodeMap((prev) => ({ ...prev, [problem.id]: problem.starterCode }))
                }
              >
                <RotateCcw size={14} /> Reset Code
              </button>
            </div>

            {activeRun && (
              <div className="fa-results">
                {activeRun.setupError ? (
                  <div className="output-console">
                    <pre className="out-error">{activeRun.setupError}</pre>
                    {friendlyErr && (
                      <div className="friendly-err-box">
                        <div className="friendly-err-head">What {friendlyErr.errorType} means</div>
                        <p>{friendlyErr.plainEnglish}</p>
                        <div className="friendly-err-fix">
                          <strong>How to fix:</strong> {friendlyErr.howToFix}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="fa-test-list">
                    {activeRun.results.map((tc) => (
                      <div key={tc.name} className={`fa-test-row ${tc.passed ? 'passed' : 'failed'}`}>
                        {tc.passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                        <div>
                          <strong>{tc.name}</strong>
                          {tc.error && <div className="fa-test-err">{tc.error}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
