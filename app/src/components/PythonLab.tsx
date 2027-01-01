import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import {
  Bug,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { LabChallenge, LabPreset } from '../types/course';
import { translatePythonError } from '../utils/errorTranslator';
import { InlineCodeText } from './InlineCodeText';
import {
  checkPythonChallenge,
  runPythonCode,
  subscribePyodideStatus,
  tracePythonCode,
  type PyodideStatus,
  type PythonRunResult,
  type TraceFrame,
} from '../utils/pyodideRunner';

interface Props {
  presets: LabPreset[];
  challenge: LabChallenge;
  lessonId: string;
  initialMode?: 'explore' | 'challenge';
  theme?: 'light' | 'dark';
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onChallengeSolved: (lessonId: string) => void;
  onSolutionPeeked?: (lessonId: string) => void;
}

export const PythonLab: React.FC<Props> = ({
  presets,
  challenge,
  lessonId,
  initialMode = 'explore',
  theme = 'light',
  isExpanded = false,
  onToggleExpand,
  onChallengeSolved,
  onSolutionPeeked,
}) => {
  const [mode, setMode] = useState<'explore' | 'challenge'>(presets.length === 0 ? 'challenge' : initialMode);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(presets[0]?.id ?? '');
  const [code, setCode] = useState<string>(
    presets.length === 0 || initialMode === 'challenge' ? challenge.starterCode : (presets[0]?.code ?? '')
  );
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<PythonRunResult | null>(null);
  const [checkResult, setCheckResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Line-by-line Mini Debugger state
  const [traceFrames, setTraceFrames] = useState<TraceFrame[] | null>(null);
  const [traceIdx, setTraceIdx] = useState<number>(0);
  const [traceError, setTraceError] = useState<string | null>(null);
  const [pyStatus, setPyStatus] = useState<PyodideStatus>('idle');

  useEffect(() => subscribePyodideStatus(setPyStatus), []);

  useEffect(() => {
    const startMode = presets.length === 0 ? 'challenge' : initialMode;
    setMode(startMode);
    setSelectedPresetId(presets[0]?.id ?? '');
    setCode(startMode === 'challenge' ? challenge.starterCode : (presets[0]?.code ?? ''));
    setRunResult(null);
    setCheckResult(null);
    setShowHint(false);
    setTraceFrames(null);
    setTraceError(null);
  }, [lessonId, presets, initialMode, challenge.starterCode]);

  const activePreset = presets.find((p) => p.id === selectedPresetId);

  const handleSelectMode = (nextMode: 'explore' | 'challenge') => {
    setMode(nextMode);
    setRunResult(null);
    setCheckResult(null);
    setTraceFrames(null);
    setTraceError(null);
    if (nextMode === 'explore') {
      const target = activePreset ?? presets[0];
      setCode(target?.code ?? '');
    } else {
      setCode(challenge.starterCode);
    }
  };

  const handleSelectPreset = (preset: LabPreset) => {
    setMode('explore');
    setSelectedPresetId(preset.id);
    setCode(preset.code);
    setRunResult(null);
    setCheckResult(null);
    setTraceFrames(null);
    setTraceError(null);
  };

  const handleRun = useCallback(async () => {
    setIsRunning(true);
    setCheckResult(null);
    setTraceFrames(null);
    setTraceError(null);
    try {
      const res = await runPythonCode(code);
      setRunResult(res);
    } finally {
      setIsRunning(false);
    }
  }, [code]);

  const runRef = useRef(handleRun);
  useEffect(() => {
    runRef.current = handleRun;
  }, [handleRun]);

  const cmExtensions = useMemo(
    () => [
      python(),
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            void runRef.current();
            return true;
          },
        },
      ]),
    ],
    []
  );

  const handleStepDebug = async () => {
    if (traceFrames) {
      setTraceIdx((index) => Math.min(traceFrames.length - 1, index + 1));
      return;
    }

    setIsRunning(true);
    setRunResult(null);
    setCheckResult(null);
    setTraceError(null);
    try {
      const res = await tracePythonCode(code);
      if (res.error) {
        setTraceError(res.error);
        setTraceFrames(null);
      } else {
        setTraceFrames(res.frames);
        setTraceIdx(0);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const handleCheck = async () => {
    setIsRunning(true);
    setTraceFrames(null);
    try {
      const runRes = await runPythonCode(code);
      setRunResult(runRes);
      if (runRes.error) {
        setCheckResult({ passed: false, message: 'Fix the Python error above, then check again.' });
        return;
      }
      const res = await checkPythonChallenge(code, challenge.testCode);
      setCheckResult({ passed: res.passed, message: res.message });
      if (res.passed) {
        onChallengeSolved(lessonId);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setRunResult(null);
    setCheckResult(null);
    setTraceFrames(null);
    setTraceError(null);
    if (mode === 'explore') {
      setCode(activePreset?.code ?? presets[0]?.code ?? '');
    } else {
      setCode(challenge.starterCode);
    }
  };

  const currentFrame = traceFrames && traceFrames[traceIdx] ? traceFrames[traceIdx] : null;
  const isTraceComplete = Boolean(traceFrames && traceIdx >= traceFrames.length - 1);
  const codeLines = code.split('\n');
  const friendlyErr = runResult?.error ? translatePythonError(runResult.error) : null;

  return (
    <section className="python-lab">
      <div className="lab-header">
        <div className="lab-title-group">
          <div className="lab-window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Terminal size={15} />
          <h3>Live Python 3 Lab</h3>
          <span className={`lab-badge ${pyStatus}`}>
            {pyStatus === 'ready'
              ? '● Python 3.12 Ready'
              : pyStatus === 'loading'
                ? '◌ Loading Python 3.12...'
                : 'Browser Sandbox'}
          </span>
        </div>
        <div className="lab-header-actions">
          {presets.length > 0 && (
            <div className="lab-mode-tabs">
              <button
                type="button"
                className={mode === 'explore' ? 'active' : ''}
                onClick={() => handleSelectMode('explore')}
              >
                Examples ({presets.length})
              </button>
              <button
                type="button"
                className={mode === 'challenge' ? 'active' : ''}
                onClick={() => handleSelectMode('challenge')}
              >
                <Sparkles size={13} /> Challenge
              </button>
            </div>
          )}
          {onToggleExpand && (
            <button
              type="button"
              className={`ctrl-btn ${isExpanded ? 'active' : ''}`}
              onClick={onToggleExpand}
              title={isExpanded ? 'Exit Focus Mode' : 'Expand Lab (Focus Mode)'}
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              {isExpanded ? 'Exit Focus' : 'Focus'}
            </button>
          )}
        </div>
      </div>

      {mode === 'explore' && presets.length > 0 ? (
        <div className="lab-presets">
          <div className="preset-pills">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`preset-pill ${selectedPresetId === p.id ? 'active' : ''}`}
                onClick={() => handleSelectPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>
          {activePreset && <p className="preset-note">{activePreset.note}</p>}
        </div>
      ) : (
        <div className="lab-challenge-box">
          <div className="challenge-top">
            <strong>{challenge.title}</strong>
            <div className="challenge-helpers">
              <button type="button" className="text-btn" onClick={() => setShowHint((v) => !v)}>
                <HelpCircle size={13} /> {showHint ? 'Hide Hint' : 'Hint'}
              </button>
              <button
                type="button"
                className="text-btn"
                onClick={() => {
                  setCode(challenge.solutionCode);
                  setCheckResult(null);
                  onSolutionPeeked?.(lessonId);
                }}
              >
                Show Solution
              </button>
            </div>
          </div>
          <p className="challenge-prompt">
            <InlineCodeText text={challenge.prompt} />
          </p>
          {showHint && (
            <div className="challenge-hint">
              💡 <InlineCodeText text={challenge.hint} />
            </div>
          )}
        </div>
      )}

      <div className="lab-editor-wrap">
        <div className="cm-shell">
          <CodeMirror
            value={code}
            height="auto"
            minHeight="145px"
            maxHeight="320px"
            extensions={cmExtensions}
            theme={theme === 'dark' ? oneDark : 'light'}
            onChange={(val) => setCode(val)}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              foldGutter: false,
              autocompletion: true,
              indentOnInput: true,
            }}
          />
        </div>

        <div className="lab-actions">
          <button type="button" className="btn-run" onClick={handleRun} disabled={isRunning} title="Ctrl/Cmd + Enter">
            {isRunning ? <Loader2 size={14} className="spin" /> : <Play size={14} />}
            {isRunning ? 'Running Python...' : 'Run Code (Ctrl+Enter)'}
          </button>
          <button
            type="button"
            className="btn-debug"
            onClick={handleStepDebug}
            disabled={isRunning || isTraceComplete}
            title={traceFrames ? 'Advance to the next line' : 'Execute line-by-line and inspect variables'}
          >
            <Bug size={14} /> {isTraceComplete ? 'Trace Complete' : traceFrames ? 'Next Line' : 'Step Line-by-Line'}
          </button>
          {mode === 'challenge' && (
            <button type="button" className="btn-check" onClick={handleCheck} disabled={isRunning}>
              <CheckCircle2 size={14} /> Check Answer
            </button>
          )}
          <button type="button" className="btn-reset" onClick={handleReset} disabled={isRunning}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Mini Debugger Panel */}
      {traceError && (
        <div className="output-console">
          <pre className="out-error">Debugger error: {traceError}</pre>
        </div>
      )}

      {traceFrames && currentFrame && (
        <div className="debugger-panel fade-in">
          <div className="debugger-head">
            <div className="debugger-title">
              <Bug size={15} />
              <span>
                Mini Debugger · Step {traceIdx + 1} of {traceFrames.length}{' '}
                {currentFrame.line > 0 ? `(Line ${currentFrame.line})` : '(Finished)'}
              </span>
            </div>
            <div className="debugger-nav">
              <button
                type="button"
                className="ctrl-btn"
                disabled={traceIdx === 0}
                onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                type="button"
                className="ctrl-btn"
                disabled={traceIdx >= traceFrames.length - 1}
                onClick={() => setTraceIdx((i) => Math.min(traceFrames.length - 1, i + 1))}
              >
                Next Line <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="debugger-grid">
            <div className="dbg-code-box">
              <div className="dbg-sub">Execution Pointer</div>
              <div className="dbg-lines">
                {codeLines.map((lnText, i) => {
                  const lnNum = i + 1;
                  const active = currentFrame.line === lnNum;
                  return (
                    <div key={lnNum} className={`dbg-line ${active ? 'active' : ''}`}>
                      <span className="dbg-ln">{lnNum}</span>
                      <code>{lnText || ' '}</code>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="dbg-vars-box">
              <div className="dbg-sub">Variables in Memory</div>
              {currentFrame.vars.length === 0 ? (
                <div className="inspector-empty">No variables assigned yet</div>
              ) : (
                <div className="dbg-var-list">
                  {currentFrame.vars.map((v) => (
                    <div key={v.name} className="dbg-var-row">
                      <span className="dbg-vname">{v.name}</span>
                      <span className="dbg-vval">{v.value}</span>
                      <span className="dbg-vtype">{v.type}</span>
                    </div>
                  ))}
                </div>
              )}
              {currentFrame.stdout && (
                <div className="dbg-stdout">
                  <div className="dbg-sub">stdout so far</div>
                  <pre>{currentFrame.stdout}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {(runResult || checkResult) && (
        <div className="lab-output">
          {checkResult && (
            <div className={`check-banner ${checkResult.passed ? 'passed' : 'failed'}`}>
              {checkResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span>{checkResult.message}</span>
            </div>
          )}
          {runResult && (
            <div className="output-console">
              <div className="output-meta">
                <span>Output</span>
                <span>{runResult.durationMs} ms</span>
              </div>
              {runResult.stdout && <pre className="out-stdout">{runResult.stdout}</pre>}
              {runResult.result && <pre className="out-expr">Out: {runResult.result}</pre>}
              {runResult.error && <pre className="out-error">{runResult.error}</pre>}
              {friendlyErr && (
                <div className="friendly-err-box">
                  <div className="friendly-err-head">
                    <Lightbulb size={14} /> What {friendlyErr.errorType} means
                  </div>
                  <p>{friendlyErr.plainEnglish}</p>
                  <div className="friendly-err-fix">
                    <strong>How to fix:</strong> {friendlyErr.howToFix}
                  </div>
                </div>
              )}
              {!runResult.stdout && !runResult.result && !runResult.error && (
                <div className="out-empty">(Code ran with no printed output)</div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
