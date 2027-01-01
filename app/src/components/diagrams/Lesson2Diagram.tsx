import React from 'react';
import { ArrowRight, CheckCircle2, Cpu, FileCode2, Layers, Terminal } from 'lucide-react';

interface Props {
  step: number;
  isPlaying: boolean;
  replayKey: number;
}

export const Lesson2Diagram: React.FC<Props> = ({ step, isPlaying, replayKey }) => {
  const stages = [
    { id: 1, title: 'report.py', sub: 'Source Code', icon: FileCode2 },
    { id: 2, title: 'Parser', sub: 'Syntax & AST', icon: Layers },
    { id: 3, title: 'Bytecode', sub: '.pyc instructions', icon: Cpu },
    { id: 4, title: 'PVM', sub: 'Virtual Machine', icon: Cpu },
    { id: 6, title: 'stdout', sub: 'Output: 590.0', icon: Terminal },
  ];

  const isStageActive = (stageId: number) => {
    if (stageId === 6) return step >= 6;
    if (stageId === 4) return step >= 4;
    return step >= stageId;
  };

  const isStageCurrent = (stageId: number) => {
    if (step === 5 && stageId === 4) return true;
    return step === stageId;
  };

  return (
    <div className="diagram-stage" key={replayKey}>
      {/* Live pipeline metrics */}
      <div className="diagram-metrics">
        <div className={`metric-pill ${step >= 1 ? 'active' : ''}`}>
          <span className="metric-label">File</span>
          <span className="metric-val">report.py</span>
        </div>
        <div className={`metric-pill ${step >= 2 ? 'active' : ''}`}>
          <span className="metric-label">Syntax</span>
          <span className="metric-val">{step >= 2 ? 'Valid ✓' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 3 ? 'active' : ''}`}>
          <span className="metric-label">Bytecode</span>
          <span className="metric-val">{step >= 3 ? 'Compiled' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 4 ? 'active' : ''}`}>
          <span className="metric-label">PVM</span>
          <span className="metric-val">{step >= 4 ? 'Executing' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 6 ? 'active' : ''}`}>
          <span className="metric-label">Output</span>
          <span className="metric-val">{step >= 6 ? '590.0' : '—'}</span>
        </div>
      </div>

      <div className="diagram-canvas l2-canvas">
        {/* Pipeline Nodes */}
        <div className="pipeline-row">
          {stages.map((st, idx) => {
            const Icon = st.icon;
            const active = isStageActive(st.id);
            const current = isStageCurrent(st.id);
            return (
              <React.Fragment key={st.id}>
                <div className={`pipe-node ${active ? 'active' : ''} ${current ? 'current' : ''}`}>
                  <div className="pipe-icon">
                    <Icon size={18} />
                  </div>
                  <div className="pipe-title">{st.title}</div>
                  <div className="pipe-sub">{st.sub}</div>
                  {active && <span className="pipe-dot" />}
                </div>
                {idx < stages.length - 1 && (
                  <div className={`pipe-connector ${step > st.id ? 'active' : ''} ${isPlaying && step === st.id ? 'pulsing' : ''}`}>
                    <ArrowRight size={16} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dynamic Inspector Panel underneath pipeline */}
        <div className="l2-inspector-grid">
          {/* Left: Source Code with active line highlight */}
          <div className="inspector-box">
            <div className="inspector-head">1. Source (report.py)</div>
            <div className="inspector-code">
              <div className={`code-line ${step >= 4 ? 'lit' : ''}`}>
                <span className="ln">1</span> <code>price = 500</code>
              </div>
              <div className={`code-line ${step >= 5 ? 'lit' : ''}`}>
                <span className="ln">2</span> <code>tax = price * 0.18</code>
              </div>
              <div className={`code-line ${step >= 6 ? 'lit' : ''}`}>
                <span className="ln">3</span> <code>print(price + tax)</code>
              </div>
            </div>
          </div>

          {/* Middle: Bytecode / AST view */}
          <div className={`inspector-box ${step >= 3 ? 'unlocked' : 'dimmed'}`}>
            <div className="inspector-head">
              {step < 2 ? '2. Waiting for Parser...' : step === 2 ? '2. Syntax Check & AST' : '3. Compiled Bytecode (.pyc)'}
            </div>
            {step < 2 && <div className="inspector-empty">Step forward to parse report.py</div>}
            {step === 2 && (
              <div className="ast-preview fade-in">
                <div className="ast-ok"><CheckCircle2 size={14} /> No SyntaxError found</div>
                <div className="ast-tree">Module → [Assign(price), Assign(tax), Call(print)]</div>
              </div>
            )}
            {step >= 3 && (
              <div className="bytecode-list fade-in">
                <div className={step === 4 ? 'bc-active' : ''}>LOAD_CONST 500 → STORE_NAME price</div>
                <div className={step === 5 ? 'bc-active' : ''}>LOAD_NAME price * 0.18 → STORE_NAME tax</div>
                <div className={step === 6 ? 'bc-active' : ''}>CALL print(price + tax)</div>
              </div>
            )}
          </div>

          {/* Right: Heap Memory & stdout */}
          <div className={`inspector-box ${step >= 5 ? 'unlocked' : 'dimmed'}`}>
            <div className="inspector-head">4. Heap Memory & Output</div>
            {step < 5 ? (
              <div className="inspector-empty">PVM creates objects here at runtime</div>
            ) : (
              <div className="heap-wrap fade-in">
                <div className="heap-row">
                  <span className="heap-var">price</span> → <span className="heap-obj">500 (int)</span>
                </div>
                <div className="heap-row">
                  <span className="heap-var">tax</span> → <span className="heap-obj">90.0 (float)</span>
                </div>
                {step >= 6 && (
                  <div className="stdout-pill fade-in">
                    <Terminal size={13} /> <span>stdout: <strong>590.0</strong></span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
