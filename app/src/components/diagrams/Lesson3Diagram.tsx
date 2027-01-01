import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, Play, Zap } from 'lucide-react';

interface Props {
  step: number;
}

export const Lesson3Diagram: React.FC<Props> = ({ step }) => {
  const [scenario, setScenario] = useState<'happy' | 'bug'>(step >= 4 ? 'bug' : 'happy');

  const activeScenario = step === 4 ? 'bug' : scenario;

  return (
    <div className="diagram-stage">
      <div className="diagram-metrics">
        <div className="metric-pill active">
          <span className="metric-label">Scenario</span>
          <span className="metric-val">{activeScenario === 'happy' ? 'Valid Code' : 'Bug on Line 3'}</span>
        </div>
        <div className={`metric-pill ${step >= 2 ? 'active' : ''}`}>
          <span className="metric-label">Compiler</span>
          <span className="metric-val">{activeScenario === 'bug' && step >= 4 ? 'Aborts Build' : step >= 2 ? 'Native Binary' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 3 ? 'active' : ''}`}>
          <span className="metric-label">Python PVM</span>
          <span className="metric-val">{activeScenario === 'bug' && step >= 4 ? 'Runs L1–L2, Fails L3' : step >= 3 ? 'Line-by-Line' : '—'}</span>
        </div>
        <div className="metric-pill active">
          <span className="metric-label">Toggle Mode</span>
          <div className="mini-toggle inline">
            <button
              type="button"
              className={activeScenario === 'happy' ? 'active' : ''}
              onClick={() => setScenario('happy')}
            >
              Happy Path
            </button>
            <button
              type="button"
              className={activeScenario === 'bug' ? 'active' : ''}
              onClick={() => setScenario('bug')}
            >
              Bug on Line 3
            </button>
          </div>
        </div>
      </div>

      <div className="diagram-canvas l3-canvas">
        <div className="l3-lanes">
          {/* Compiler Lane */}
          <div className={`l3-lane ${step >= 2 ? 'active' : ''}`}>
            <div className="lane-header">
              <Zap size={16} />
              <span>Compiled Language (C / Go / Rust)</span>
            </div>
            <div className="lane-steps">
              <div className="lane-box">1. Full Program Scan</div>
              <span className="lane-arrow">→</span>
              {activeScenario === 'bug' ? (
                <div className="lane-box error">
                  <AlertTriangle size={14} /> Compile Failed! (Line 3 error caught before running)
                </div>
              ) : (
                <>
                  <div className="lane-box">2. Machine Binary (.exe)</div>
                  <span className="lane-arrow">→</span>
                  <div className="lane-box success">
                    <CheckCircle2 size={14} /> Runs at max CPU speed
                  </div>
                </>
              )}
            </div>
            <div className="lane-output">
              <strong>Output:</strong>{' '}
              {activeScenario === 'bug'
                ? 'Nothing runs (0 lines executed until fixed).'
                : 'Line 1 ✓  Line 2 ✓  Line 3 ✓ (very fast)'}
            </div>
          </div>

          {/* Python Interpreter Lane */}
          <div className={`l3-lane python ${step >= 3 ? 'active' : ''}`}>
            <div className="lane-header">
              <Cpu size={16} />
              <span>Python (Bytecode + PVM Interpreter)</span>
            </div>
            <div className="lane-steps">
              <div className="lane-box">1. Quick Bytecode</div>
              <span className="lane-arrow">→</span>
              <div className="lane-box run">
                <Play size={13} /> Line 1 ✓
              </div>
              <span className="lane-arrow">→</span>
              <div className="lane-box run">
                <Play size={13} /> Line 2 ✓
              </div>
              <span className="lane-arrow">→</span>
              {activeScenario === 'bug' ? (
                <div className="lane-box error">
                  <AlertTriangle size={14} /> Line 3 Crashes!
                </div>
              ) : (
                <div className="lane-box success">
                  <CheckCircle2 size={14} /> Line 3 ✓
                </div>
              )}
            </div>
            <div className="lane-output">
              <strong>Output:</strong>{' '}
              {activeScenario === 'bug'
                ? 'Lines 1 & 2 printed! Then stops with Runtime Error at Line 3.'
                : 'Instant feedback — runs immediately without a separate build step.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
