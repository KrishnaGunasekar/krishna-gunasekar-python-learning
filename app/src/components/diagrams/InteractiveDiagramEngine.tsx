import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import type { StepVisual } from '../../types/course';

interface Props {
  visual: StepVisual;
  replayKey: number;
}

export const InteractiveDiagramEngine: React.FC<Props> = ({ visual, replayKey }) => {
  return (
    <div className="diagram-stage" key={replayKey}>
      {visual.metrics && visual.metrics.length > 0 && (
        <div className="diagram-metrics">
          {visual.metrics.map((m) => (
            <div key={m.label} className={`metric-pill ${m.active !== false ? 'active' : ''}`}>
              <span className="metric-label">{m.label}</span>
              <span className="metric-val">{m.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="diagram-canvas fade-in">
        {visual.caption && <div className="viz-caption">{visual.caption}</div>}

        {visual.mode === 'pipeline' && visual.items && (
          <div className="pipeline-row">
            {visual.items.map((item, idx) => (
              <React.Fragment key={`${item.label}-${idx}`}>
                <div className={`pipe-node ${item.active !== false ? 'active' : ''} ${item.tone ? `tone-${item.tone}` : ''}`}>
                  <div className="pipe-title">{item.label}</div>
                  {item.value && <div className="pipe-val-chip">{item.value}</div>}
                  {item.sub && <div className="pipe-sub">{item.sub}</div>}
                </div>
                {idx < visual.items!.length - 1 && (
                  <div className="pipe-connector active">
                    <ArrowRight size={16} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {visual.mode === 'memory' && visual.items && (
          <div className="types-flow">
            {visual.items.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="type-row">
                <div className="var-label">{item.label}</div>
                <div className="var-arrow">──▶</div>
                <div className={`obj-box ${item.tone ?? 'blue'}`}>
                  <span className="obj-val">{item.value ?? ''}</span>
                  {item.sub && <span className="obj-type">{item.sub}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {visual.mode === 'comparison' && (
          <div className="l1-compare-grid">
            <div className="code-compare-card">
              <div className="code-compare-head">
                <span>{visual.leftTitle ?? 'Approach A'}</span>
              </div>
              {visual.leftCode && <pre className="code-block-pre">{visual.leftCode}</pre>}
              {visual.leftNote && <div className="code-compare-foot muted">{visual.leftNote}</div>}
            </div>
            <div className="code-compare-card python">
              <div className="code-compare-head">
                <span>{visual.rightTitle ?? 'Approach B (Pythonic)'}</span>
              </div>
              {visual.rightCode && <pre className="code-block-pre py-highlight">{visual.rightCode}</pre>}
              {visual.rightNote && <div className="code-compare-foot success">{visual.rightNote}</div>}
            </div>
          </div>
        )}

        {visual.mode === 'sequence' && visual.items && (
          <div className="seq-strip">
            {visual.items.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className={`seq-cell ${item.active ? 'active' : ''} ${item.tone ? `tone-${item.tone}` : ''}`}
              >
                <span className="seq-idx">{item.sub ?? idx}</span>
                <span className="seq-val">{item.label}</span>
                {item.value && <span className="seq-tag">{item.value}</span>}
              </div>
            ))}
          </div>
        )}

        {visual.mode === 'scopes' && visual.items && (
          <div className="scopes-stack">
            {visual.items.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className={`scope-layer ${item.active !== false ? 'active' : ''} ${item.tone ? `tone-${item.tone}` : ''}`}
                style={{ marginLeft: `${idx * 12}px` }}
              >
                <div className="scope-layer-head">
                  <Layers size={14} />
                  <strong>{item.label}</strong>
                  {item.sub && <span className="scope-sub">{item.sub}</span>}
                </div>
                {item.value && <div className="scope-val">{item.value}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
