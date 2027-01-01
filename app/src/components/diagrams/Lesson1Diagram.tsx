import React, { useState } from 'react';
import { Check, Cpu, Globe, Sparkles, Terminal, X } from 'lucide-react';

interface Props {
  step: number;
  isPlaying: boolean;
}

export const Lesson1Diagram: React.FC<Props> = ({ step }) => {
  const [compareLang, setCompareLang] = useState<'java' | 'cpp'>('java');

  return (
    <div className="diagram-stage">
      {/* Top status bar inside diagram */}
      <div className="diagram-metrics">
        <div className={`metric-pill ${step >= 1 ? 'active' : ''}`}>
          <span className="metric-label">Born</span>
          <span className="metric-val">1991</span>
        </div>
        <div className={`metric-pill ${step >= 2 ? 'active' : ''}`}>
          <span className="metric-label">Boilerplate</span>
          <span className="metric-val">{step >= 2 ? 'Minimal' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 3 ? 'active' : ''}`}>
          <span className="metric-label">Typing</span>
          <span className="metric-val">{step >= 3 ? 'Dynamic' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 4 ? 'active' : ''}`}>
          <span className="metric-label">Ecosystem</span>
          <span className="metric-val">{step >= 4 ? 'Stdlib + PyPI' : '—'}</span>
        </div>
        <div className={`metric-pill ${step >= 5 ? 'active' : ''}`}>
          <span className="metric-label">Standard</span>
          <span className="metric-val">{step >= 5 ? 'Python 3.x' : '—'}</span>
        </div>
      </div>

      {/* Main visual canvas */}
      <div className="diagram-canvas l1-canvas">
        {/* Step 1: Origin */}
        {step === 1 && (
          <div className="l1-card-center fade-in">
            <div className="l1-badge">Guido van Rossum · 1991</div>
            <div className="l1-hero-box">
              <div className="l1-py-logo">py</div>
              <div>
                <div className="l1-hero-title">Python Philosophy</div>
                <div className="l1-hero-sub">
                  “Readability counts.” Named after <em>Monty Python’s Flying Circus</em>, not the snake.
                </div>
              </div>
            </div>
            <div className="l1-os-row">
              <span className="os-chip"><Globe size={14} /> Windows</span>
              <span className="os-chip"><Globe size={14} /> macOS</span>
              <span className="os-chip"><Globe size={14} /> Linux</span>
              <span className="os-chip accent"><Sparkles size={14} /> Open Source</span>
            </div>
          </div>
        )}

        {/* Step 2: Syntax Comparison */}
        {step === 2 && (
          <div className="l1-compare-grid fade-in">
            <div className="code-compare-card legacy">
              <div className="code-compare-head">
                <span>Traditional ({compareLang === 'java' ? 'Java' : 'C++'})</span>
                <div className="mini-toggle">
                  <button
                    type="button"
                    className={compareLang === 'java' ? 'active' : ''}
                    onClick={() => setCompareLang('java')}
                  >
                    Java
                  </button>
                  <button
                    type="button"
                    className={compareLang === 'cpp' ? 'active' : ''}
                    onClick={() => setCompareLang('cpp')}
                  >
                    C++
                  </button>
                </div>
              </div>
              <pre className="code-block-pre">
                {compareLang === 'java'
                  ? `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`
                  : `#include <iostream>
int main() {
  std::cout << "Hello, World!" << std::endl;
  return 0;
}`}
              </pre>
              <div className="code-compare-foot muted">Requires class/headers, braces, semicolons</div>
            </div>

            <div className="code-compare-card python">
              <div className="code-compare-head">
                <span>Python 3</span>
                <span className="pill-green">1 line · No boilerplate</span>
              </div>
              <pre className="code-block-pre py-highlight">
                {`print("Hello, World!")`}
              </pre>
              <div className="code-compare-foot success">
                <Check size={14} /> Clean, English-like, zero ceremony
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Dynamic Typing */}
        {step === 3 && (
          <div className="l1-types-wrap fade-in">
            <div className="l1-types-title">Variables bind to typed objects automatically at runtime</div>
            <div className="types-flow">
              {[
                { name: 'revenue', val: '50000', type: 'int', color: 'blue' },
                { name: 'margin', val: '0.18', type: 'float', color: 'amber' },
                { name: 'team', val: '"Analytics"', type: 'str', color: 'green' },
                { name: 'is_active', val: 'True', type: 'bool', color: 'purple' },
              ].map((item) => (
                <div key={item.name} className="type-row">
                  <div className="var-label">{item.name}</div>
                  <div className="var-arrow">──▶</div>
                  <div className={`obj-box ${item.color}`}>
                    <span className="obj-val">{item.val}</span>
                    <span className="obj-type">{item.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Ecosystem */}
        {step === 4 && (
          <div className="l1-eco-wrap fade-in">
            <div className="eco-core">
              <Cpu size={20} />
              <div>
                <strong>Python Core + Standard Library</strong>
                <span>math · datetime · json · csv · re · pathlib</span>
              </div>
            </div>
            <div className="eco-branches">
              <div className="eco-card">
                <span className="eco-tag">Data & BI</span>
                <strong>Pandas · NumPy · Polars</strong>
                <p>Clean spreadsheets, automate reports, analyze millions of rows</p>
              </div>
              <div className="eco-card">
                <span className="eco-tag">AI & ML</span>
                <strong>PyTorch · scikit-learn</strong>
                <p>Train models, build LLM workflows, automate predictions</p>
              </div>
              <div className="eco-card">
                <span className="eco-tag">Web & APIs</span>
                <strong>FastAPI · Django · Flask</strong>
                <p>Build production backends and REST APIs rapidly</p>
              </div>
              <div className="eco-card">
                <span className="eco-tag">Automation</span>
                <strong>Playwright · Requests</strong>
                <p>Automate files, emails, QA tests, and cloud tasks</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Python 3 vs Python 2 */}
        {step === 5 && (
          <div className="l1-ver-wrap fade-in">
            <div className="ver-card retired">
              <div className="ver-head">
                <X size={16} /> <span>Python 2.7</span>
              </div>
              <div className="ver-status">Retired (EOL 2020)</div>
              <p>Legacy only. Do not use for new projects or learning.</p>
            </div>
            <div className="ver-arrow">──▶</div>
            <div className="ver-card active">
              <div className="ver-head">
                <Check size={16} /> <span>Python 3 (3.12+)</span>
              </div>
              <div className="ver-status">Modern Standard</div>
              <div className="ver-cmd">
                <Terminal size={13} /> <code>python --version</code>
              </div>
              <p>Faster, cleaner, type-hinted, and active in this browser lab.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
