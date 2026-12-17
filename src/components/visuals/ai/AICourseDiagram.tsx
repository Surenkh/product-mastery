import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Maximize2,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import type { AiAccentTone, AiDiagramNode, AiDiagramSpec } from '../../../types/aiHub';
import { playPageFlip } from '../../../utils/soundEngine';

interface AICourseDiagramProps {
  spec: AiDiagramSpec;
  courseNumber: number;
  studied: boolean;
  showXp?: boolean;
  onInspectVisual?: () => void;
}

const TONE_VARS: Record<AiAccentTone, { bg: string; border: string; pill: string; ink: string }> = {
  violet: {
    bg: 'var(--p5-tint-soft)',
    border: 'var(--p5-main)',
    pill: 'var(--p5-tint)',
    ink: 'var(--p5-ink)',
  },
  emerald: {
    bg: 'var(--p1-tint-soft)',
    border: 'var(--p1-main)',
    pill: 'var(--p1-tint)',
    ink: 'var(--p1-ink)',
  },
  sky: {
    bg: 'var(--slab-sky-bg)',
    border: 'var(--p2-main)',
    pill: 'var(--p2-tint)',
    ink: 'var(--p2-ink)',
  },
  amber: {
    bg: 'var(--slab-gold-bg)',
    border: 'var(--p4-main)',
    pill: 'var(--p4-tint)',
    ink: 'var(--p4-ink)',
  },
  rose: {
    bg: 'var(--p3-tint-soft)',
    border: 'var(--p3-main)',
    pill: 'var(--p3-tint)',
    ink: 'var(--p3-ink)',
  },
  lime: {
    bg: 'var(--slab-lime-bg)',
    border: 'var(--p1-main)',
    pill: 'var(--note-lime)',
    ink: 'var(--p1-ink)',
  },
};

function getTone(tone?: AiAccentTone) {
  return TONE_VARS[tone ?? 'violet'];
}

export function AICourseDiagram({
  spec,
  courseNumber,
  studied,
  showXp = true,
  onInspectVisual,
}: AICourseDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(spec.nodes[0]?.id ?? '');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setSelectedId(spec.nodes[0]?.id ?? '');
  }, [courseNumber, spec]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  const activeNode: AiDiagramNode | undefined =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  function handleSelectNode(nodeId: string) {
    playPageFlip();
    setSelectedId(nodeId);
    onInspectVisual?.();
  }

  function renderCanvasBody() {
    switch (spec.kind) {
      case 'nested-hierarchy':
        return (
          <div className="ai-diag-nested">
            {spec.nodes.map((node, idx) => {
              const t = getTone(node.tone);
              const isSelected = node.id === activeNode?.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={isSelected ? 'ai-diag-nested-ring is-selected' : 'ai-diag-nested-ring'}
                  style={{
                    background: t.bg,
                    borderColor: isSelected ? 'var(--color-ink-border)' : t.border,
                    marginInline: `${Math.min(idx * (spec.nestIndent ?? 10), 32)}px`,
                  }}
                  onClick={() => handleSelectNode(node.id)}
                >
                  <div className="ai-diag-node-top">
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `Layer ${idx + 1}`}
                    </span>
                    <span className="ai-diag-node-title">{node.label}</span>
                  </div>
                  {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                </button>
              );
            })}
          </div>
        );

      case 'pipeline-flow':
        return (
          <div className="ai-diag-pipeline">
            {spec.nodes.map((node, idx) => {
              const t = getTone(node.tone);
              const isSelected = node.id === activeNode?.id;
              return (
                <div key={node.id} className="ai-diag-pipeline-item">
                  <button
                    type="button"
                    className={isSelected ? 'ai-diag-node-card is-selected' : 'ai-diag-node-card'}
                    style={{ background: t.bg, borderColor: isSelected ? 'var(--color-ink-border)' : t.border }}
                    onClick={() => handleSelectNode(node.id)}
                  >
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `0${idx + 1}`}
                    </span>
                    <strong className="ai-diag-node-title">{node.label}</strong>
                    {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                  </button>
                  {idx < spec.nodes.length - 1 && (
                    <span className="ai-diag-arrow-sep" aria-hidden="true">
                      <ArrowRight size={16} className="ai-diag-arrow-h" />
                      <ArrowDown size={16} className="ai-diag-arrow-v" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        );

      case 'comparison-matrix':
        return (
          <div className="ai-diag-matrix-wrap">
            {spec.rows && spec.rows.length > 0 && (
              <div className="ai-diag-table-scroll">
                <table className="ai-diag-table">
                  <thead>
                    <tr>
                      <th>Dimension</th>
                      <th>{spec.leftColumnTitle ?? 'Approach A'}</th>
                      <th>{spec.rightColumnTitle ?? 'Approach B'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {spec.rows.map((row) => (
                      <tr key={row.dimension}>
                        <td className="ai-diag-table-dim">{row.dimension}</td>
                        <td>{row.left}</td>
                        <td>{row.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="ai-diag-chip-row" data-count={spec.nodes.length}>
              {spec.nodes.map((node, idx) => {
                const t = getTone(node.tone);
                const isSelected = node.id === activeNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={isSelected ? 'ai-diag-node-card is-selected' : 'ai-diag-node-card'}
                    style={{ background: t.bg, borderColor: isSelected ? 'var(--color-ink-border)' : t.border }}
                    onClick={() => handleSelectNode(node.id)}
                  >
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `0${idx + 1}`}
                    </span>
                    <strong className="ai-diag-node-title">{node.label}</strong>
                    {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'hub-spoke':
        return (
          <div className="ai-diag-hub-wrap">
            <div className="ai-diag-hub-center">
              <span className="ai-diag-step-tag" style={{ background: 'var(--p5-tint)', color: 'var(--p5-ink)' }}>
                CORE HUB
              </span>
              <strong>{spec.centerLabel ?? 'AI Agent Core'}</strong>
              {spec.centerDetail && <p>{spec.centerDetail}</p>}
            </div>
            <div className="ai-diag-hub-spokes">
              {spec.nodes.map((node, idx) => {
                const t = getTone(node.tone);
                const isSelected = node.id === activeNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={isSelected ? 'ai-diag-node-card is-selected' : 'ai-diag-node-card'}
                    style={{ background: t.bg, borderColor: isSelected ? 'var(--color-ink-border)' : t.border }}
                    onClick={() => handleSelectNode(node.id)}
                  >
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `Node ${idx + 1}`}
                    </span>
                    <strong className="ai-diag-node-title">{node.label}</strong>
                    {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'layered-stack':
        return (
          <div className="ai-diag-stack">
            {spec.nodes.map((node, idx) => {
              const t = getTone(node.tone);
              const isSelected = node.id === activeNode?.id;
              return (
                <div key={node.id} className="ai-diag-stack-row">
                  <button
                    type="button"
                    className={isSelected ? 'ai-diag-stack-bar is-selected' : 'ai-diag-stack-bar'}
                    style={{ background: t.bg, borderColor: isSelected ? 'var(--color-ink-border)' : t.border }}
                    onClick={() => handleSelectNode(node.id)}
                  >
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `Tier ${idx + 1}`}
                    </span>
                    <span className="ai-diag-stack-text">
                      <strong className="ai-diag-node-title">{node.label}</strong>
                      {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                    </span>
                  </button>
                  {idx < spec.nodes.length - 1 && spec.connectors !== false && (
                    <span className="ai-diag-stack-connector" aria-hidden="true">
                      <ArrowDown size={15} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        );

      case 'loop-decision':
        return (
          <div className="ai-diag-loop-wrap">
            {spec.loopBanner !== false && (
              <div className="ai-diag-loop-banner">
                <RefreshCw size={15} aria-hidden="true" />
                <span>{spec.loopBanner ?? 'Continuous Feedback & Verification Cycle. Tap any stage to inspect.'}</span>
              </div>
            )}
            <div className="ai-diag-loop-grid">
              {spec.nodes.map((node, idx) => {
                const t = getTone(node.tone);
                const isSelected = node.id === activeNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={isSelected ? 'ai-diag-node-card is-selected' : 'ai-diag-node-card'}
                    style={{ background: t.bg, borderColor: isSelected ? 'var(--color-ink-border)' : t.border }}
                    onClick={() => handleSelectNode(node.id)}
                  >
                    <span className="ai-diag-step-tag" style={{ background: t.pill, color: t.ink }}>
                      {node.badge ?? `Step ${idx + 1}`}
                    </span>
                    <strong className="ai-diag-node-title">{node.label}</strong>
                    {node.sublabel && <span className="ai-diag-node-sub">{node.sublabel}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );
    }
  }

  const diagramShell = (inModal: boolean) => (
    <div className={inModal ? 'ai-poster-stage is-lightbox' : 'ai-poster-stage'}>
      <div className="ai-poster-header">
        <div>
          <span className="ai-poster-kicker">
            <Sparkles size={13} aria-hidden="true" />
            <span>Interactive Visual Notebook · Course {String(courseNumber).padStart(2, '0')}</span>
          </span>
          <h2 className="ai-poster-title">{spec.title}</h2>
        </div>
        <div className="ai-poster-actions">
          {studied ? (
            <span className="ai-visual-studied-pill">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{showXp ? 'Visual Studied (+15 XP)' : 'Visual Studied'}</span>
            </span>
          ) : (
            <button
              type="button"
              className="ai-visual-study-btn"
              onClick={() => {
                playPageFlip();
                onInspectVisual?.();
              }}
            >
              <span>{showXp ? 'Mark Studied (+15 XP)' : 'Mark Studied'}</span>
            </button>
          )}
          {!inModal ? (
            <button
              type="button"
              className="icon-action-btn"
              aria-label="Expand visual diagram"
              title="Expand visual diagram"
              onClick={() => {
                playPageFlip();
                setLightboxOpen(true);
                onInspectVisual?.();
              }}
            >
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="icon-action-btn"
              aria-label="Close expanded diagram"
              onClick={() => setLightboxOpen(false)}
              autoFocus
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {spec.formula && <div className="ai-poster-formula">{spec.formula}</div>}

      <div className="ai-poster-graph-canvas">{renderCanvasBody()}</div>

      {activeNode && (() => {
        const activeTone = getTone(activeNode.tone);
        return (
          <div
            key={activeNode.id}
            className="ai-poster-inspector tab-panel-enter"
            aria-live="polite"
            style={{
              background: activeTone.bg,
              borderLeftColor: activeTone.border,
              borderColor: activeTone.border,
            }}
          >
            <div className="ai-poster-inspector-head">
              <span
                className="ai-poster-inspector-badge"
                style={{
                  background: activeTone.pill,
                  color: activeTone.ink,
                }}
              >
                INSPECTING
              </span>
              <strong>{activeNode.label}</strong>
            </div>
            <p>{activeNode.detail}</p>
          </div>
        );
      })()}

      <p className="ai-poster-caption">{spec.caption}</p>
    </div>
  );

  return (
    <>
      {diagramShell(false)}
      <dialog
        ref={dialogRef}
        className="ai-diagram-lightbox"
        aria-label={`${spec.title} expanded visual`}
        onCancel={(e) => {
          e.preventDefault();
          setLightboxOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setLightboxOpen(false);
          }
        }}
      >
        <div className="ai-diagram-lightbox-sheet">{diagramShell(true)}</div>
      </dialog>
    </>
  );
}
