import { useEffect, useRef } from 'react';
import { BookOpen, ClipboardCheck, MessageSquareQuote, X } from 'lucide-react';
import type { PracticalArtifactKind, PracticalExample } from '../types/course';
import { playPageFlip } from '../utils/soundEngine';
import { CitationList } from './CitationList';
import { ArtifactCornerDoodle } from './graphics/ArtifactCornerDoodle';

interface PracticalExampleModalProps {
  example: PracticalExample | null;
  conceptHeading: string;
  onClose: () => void;
}

const ARTIFACT_KIND_LABELS: Record<PracticalArtifactKind, string> = {
  'quadrant-board': 'Whiteboard Ritual',
  'comparison-table': 'Side-by-Side Comparison',
  'checklist-audit': 'Field Audit Checklist',
  'decision-memo': 'Product Decision Memo',
  'interview-script': 'Interview Script',
  'matrix-score': 'Scored Matrix',
};

export function getArtifactKindLabel(kind: PracticalArtifactKind): string {
  return ARTIFACT_KIND_LABELS[kind];
}

function extractMeterValue(text: string): { pct: number; label: string; tone: 'green' | 'yellow' | 'red' } | null {
  const ratioMatch = text.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(5|10|100)\b/);
  if (ratioMatch) {
    const num = Number(ratioMatch[1]);
    const den = Number(ratioMatch[2]);
    if (den > 0 && num <= den) {
      const pct = Math.round((num / den) * 100);
      const tone = pct >= 70 ? 'green' : pct >= 50 ? 'yellow' : 'red';
      return { pct, label: `${num}/${den}`, tone };
    }
  }
  const pctMatch = text.match(/^\s*(\d+(?:\.\d+)?)\s*%/);
  if (pctMatch) {
    const pct = Math.round(Number(pctMatch[1]));
    if (pct >= 0 && pct <= 100) {
      const tone = pct >= 70 ? 'green' : pct >= 45 ? 'yellow' : 'red';
      return { pct, label: `${pct}%`, tone };
    }
  }
  return null;
}

function renderQuadrantItem(text: string) {
  // 1) Health status items: e.g. "Team Mood: GREEN — Zero weekend Slack alerts..."
  const healthMatch = text.match(/^([^:]+):\s*(GREEN|YELLOW|RED|WARNING)\b(?:\s*[—–-]\s*)?(.*)$/i);
  if (healthMatch) {
    const [, prefix, rawStatus, rest] = healthMatch;
    const upper = rawStatus.toUpperCase();
    const tone = upper === 'GREEN' ? 'green' : upper === 'RED' ? 'red' : 'yellow';
    const label = upper === 'GREEN' ? 'Healthy' : upper === 'RED' ? 'At Risk' : 'Watch';
    return (
      <div className="artifact-item-stack">
        <div className="artifact-item-top">
          <span className="artifact-status-pill" data-tone={tone}>
            <span className="artifact-health-dot" data-tone={tone} aria-hidden="true" />
            <span>{label}</span>
          </span>
          <strong className="artifact-item-lead">{prefix}</strong>
        </div>
        {rest && <span className="artifact-item-sub">{rest}</span>}
      </div>
    );
  }

  // 2) Confidence meter items: e.g. "KR1 ... Confidence 7/10 (...)" or "... Confidence: 5/10"
  const confMatch = text.match(/(\d+(?:\.\d+)?)\s*\/\s*10\b/);
  if (confMatch) {
    const score = Number(confMatch[1]);
    if (score >= 0 && score <= 10) {
      const pct = Math.round(score * 10);
      const tone = score >= 7 ? 'green' : score >= 5 ? 'yellow' : 'red';
      return (
        <div className="artifact-item-stack">
          <span>{text}</span>
          <div className="artifact-inline-meter" aria-label={`Confidence ${score} out of 10`}>
            <div className="artifact-meter-track">
              <div className="artifact-meter-fill" data-tone={tone} style={{ width: `${Math.max(8, pct)}%` }} />
            </div>
            <span className="artifact-meter-score" data-tone={tone}>
              {score}/10
            </span>
          </div>
        </div>
      );
    }
  }

  // 3) Fallback for bare GREEN / YELLOW / RED token anywhere inside text
  if (/\b(GREEN|YELLOW|WARNING|RED)\b/.test(text)) {
    const tone = /\bRED\b/.test(text) ? 'red' : /\bGREEN\b/.test(text) ? 'green' : 'yellow';
    return (
      <div className="artifact-item-top">
        <span className="artifact-health-dot" data-tone={tone} aria-hidden="true" />
        <span>{text}</span>
      </div>
    );
  }

  return <span>{text}</span>;
}

const CONTRAST_BAD_COL_RE =
  /premature|broken|dry|weak|old|trap|factory|bad|avoid|skip|flawed|wrong|myth|before|anti-pattern|command|fail/i;

function resolveTableColorMode(
  example: PracticalExample
): 'col-contrast' | 'row-graded' | 'neutral' {
  const cols = example.columns ?? [];
  const rows = example.rows ?? [];
  const tones = new Set(rows.map((r) => r.tone ?? 'neutral'));
  const hasMixedRowTones = tones.size > 1;

  if (example.artifactKind === 'comparison-table') {
    if (hasMixedRowTones) return 'row-graded';
    if (cols.length === 3 && CONTRAST_BAD_COL_RE.test(cols[1] ?? '')) {
      return 'col-contrast';
    }
    return 'neutral';
  }

  return hasMixedRowTones || tones.has('green') || tones.has('yellow') || tones.has('red')
    ? 'row-graded'
    : 'neutral';
}

function renderTableCell(cell: string, artifactKind: PracticalArtifactKind) {
  if (artifactKind === 'matrix-score') {
    const meter = extractMeterValue(cell);
    if (meter) {
      const rest = cell
        .replace(/^\s*\d+(?:\.\d+)?\s*\/\s*(?:5|10|100)\b/, '')
        .replace(/^\s*\d+(?:\.\d+)?\s*%/, '')
        .replace(/^\s*[—–():,-]*\s*/, '')
        .replace(/\)\s*$/, '')
        .trim();
      return (
        <div className="artifact-cell-meter-wrap">
          <div className="artifact-inline-meter">
            <div className="artifact-meter-track">
              <div
                className="artifact-meter-fill"
                data-tone={meter.tone}
                style={{ width: `${Math.max(8, meter.pct)}%` }}
              />
            </div>
            <span className="artifact-meter-score" data-tone={meter.tone}>
              {meter.label}
            </span>
          </div>
          {rest && <span className="artifact-cell-note">{rest}</span>}
        </div>
      );
    }
  }
  return cell;
}

function renderSectionLine(line: string, idx: number) {
  const labeledMatch = line.match(
    /^(Instead of|Skip|Avoid|Weak|Say|Ask|Listen for|Follow-up|Target signal|Goal|Decision|Rule|Next step|Owner|Check):\s*(.+)$/i
  );
  if (labeledMatch) {
    const [, rawTag, content] = labeledMatch;
    const lower = rawTag.toLowerCase();
    const tone =
      lower === 'instead of' || lower === 'skip' || lower === 'avoid' || lower === 'weak'
        ? 'avoid'
        : lower === 'ask' || lower === 'say'
          ? 'ask'
          : 'signal';
    return (
      <div key={idx} className="artifact-dialogue-line">
        <span className="artifact-line-badge" data-tone={tone}>
          {rawTag}
        </span>
        <span>{content}</span>
      </div>
    );
  }
  return (
    <p key={idx} className="artifact-section-body">
      {line}
    </p>
  );
}

export function PracticalExampleModal({
  example,
  conceptHeading,
  onClose,
}: PracticalExampleModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (example && !dialog.open) {
      dialog.showModal();
    } else if (!example && dialog.open) {
      dialog.close();
    }
  }, [example]);

  function handleClose() {
    playPageFlip();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="example-modal"
      aria-labelledby="example-modal-title"
      aria-describedby="example-modal-context"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      {example && (
        <div className="example-modal-card">
          {/* Header */}
          <header className="example-modal-header">
            <div className="example-modal-head-copy">
              <div className="example-modal-badges">
                <span className="example-modal-tag">
                  <ClipboardCheck size={13} aria-hidden="true" />
                  <span>Practical Example · {ARTIFACT_KIND_LABELS[example.artifactKind]}</span>
                </span>
              </div>
              <h2 id="example-modal-title" className="example-modal-title">
                {example.title}
              </h2>
              <p className="example-modal-concept-ref">Applied from: {conceptHeading}</p>
            </div>

            <div className="example-modal-head-right">
              <div className="example-modal-doodle-wrap" aria-hidden="true">
                <ArtifactCornerDoodle variant={example.artifactKind} />
              </div>
              <button
                type="button"
                className="icon-action-btn"
                aria-label="Close practical example dialog"
                onClick={handleClose}
                autoFocus
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Scrollable Body */}
          <div className="example-modal-body">
            {/* Zone 1: Workplace Context */}
            <section className="example-zone">
              <h3 className="example-zone-heading">Workplace Context</h3>
              <p id="example-modal-context" className="example-context-text">
                {example.context}
              </p>
            </section>

            {/* Zone 2: Worked Artifact Stage (Graph-Paper Cutout) */}
            <section className="example-zone">
              <h3 className="example-zone-heading">What It Looks Like</h3>
              <div className="example-artifact-stage">
                {/* Renderer 1: 4-Quadrant Whiteboard (e.g., Monday Commitments) */}
                {example.artifactKind === 'quadrant-board' && example.quadrants && (
                  <div className="artifact-quadrant-grid">
                    {example.quadrants.map((quad, qIdx) => {
                      const fallbackTones: Array<'yellow' | 'sky' | 'gold' | 'lime'> = [
                        'yellow',
                        'sky',
                        'gold',
                        'lime',
                      ];
                      const tone = quad.tone ?? fallbackTones[qIdx % fallbackTones.length];
                      return (
                        <div key={quad.title} className="artifact-quadrant-cell" data-tone={tone}>
                          <div className="artifact-quadrant-head">
                            <span className="artifact-quadrant-title">{quad.title}</span>
                            {quad.badge && <span className="artifact-quadrant-badge">{quad.badge}</span>}
                          </div>
                          <ul className="artifact-quadrant-list">
                            {quad.items.map((item, idx) => (
                              <li key={`${qIdx}-${idx}`}>{renderQuadrantItem(item)}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Renderer 2: Structured Table / Scored Matrix */}
                {(example.artifactKind === 'comparison-table' ||
                  example.artifactKind === 'matrix-score') &&
                  example.columns &&
                  example.rows && (() => {
                    const tableColorMode = resolveTableColorMode(example);
                    return (
                      <div className="artifact-table-wrap">
                        <table
                          className="artifact-table"
                          data-kind={example.artifactKind}
                          data-color-mode={tableColorMode}
                        >
                          <thead>
                            <tr>
                              {example.columns.map((col) => (
                                <th key={col} scope="col">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {example.rows.map((row) => (
                              <tr
                                key={row.label}
                                data-tone={
                                  tableColorMode === 'row-graded' ? (row.tone ?? 'neutral') : 'neutral'
                                }
                              >
                                <th scope="row">
                                  <span>{row.label}</span>
                                  {row.badge && (
                                    <span className="artifact-row-badge" data-tone={row.tone ?? 'neutral'}>
                                      {row.badge}
                                    </span>
                                  )}
                                </th>
                                {row.cells.map((cell, cIdx) => (
                                  <td key={`${row.label}-${cIdx}`}>
                                    {renderTableCell(cell, example.artifactKind)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}

                {/* Renderer 3: Decision Memo / Checklist Audit / Interview Script */}
                {(example.artifactKind === 'checklist-audit' ||
                  example.artifactKind === 'decision-memo' ||
                  example.artifactKind === 'interview-script') &&
                  example.sections && (
                    <div
                      className="artifact-sections-list"
                      data-kind={example.artifactKind}
                    >
                      {example.sections.map((sec, sIdx) => {
                        const lines = sec.body
                          .split('\n')
                          .map((l) => l.trim())
                          .filter(Boolean);
                        const stepNum = String(sIdx + 1).padStart(2, '0');

                        return (
                          <div key={sec.heading} className="artifact-section-card">
                            <div className="artifact-section-top">
                              <span className="artifact-step-badge" aria-hidden="true">
                                {example.artifactKind === 'interview-script' ? (
                                  <MessageSquareQuote size={13} />
                                ) : (
                                  stepNum
                                )}
                              </span>
                              <div className="artifact-section-head">{sec.heading}</div>
                            </div>
                            <div className="artifact-section-lines">
                              {lines.map((line, lIdx) => renderSectionLine(line, lIdx))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>
            </section>

            {/* Zone 3: Unified Book Lesson Summary */}
            <section className="example-why-box">
              <div className="example-why-head">
                <BookOpen size={16} aria-hidden="true" />
                <span>Book Lesson in Action</span>
              </div>
              <p className="example-takeaway-line">{example.takeaway}</p>
              {example.whatThisPrevents && (
                <p className="example-why-copy">
                  <strong>Pitfall avoided:</strong> {example.whatThisPrevents}
                </p>
              )}
            </section>
          </div>

          {/* Sticky Footer */}
          <footer className="example-modal-footer">
            <div className="example-modal-citations">
              <span className="example-grounded-label">Grounded in</span>
              <CitationList citations={example.citations} />
            </div>
            <button type="button" className="btn-primary" onClick={handleClose}>
              Back to Lesson
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
