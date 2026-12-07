import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardList,
  Compass,
  HelpCircle,
  Link2,
  Lock,
  Quote,
  Sparkles,
} from 'lucide-react';
import { TOPIC_MAP } from '../data/curriculum';
import { XP_VALUES } from '../data/gamification';
import type { ChapterBlock, LessonContent, PracticalExample } from '../types/course';
import { isTopicFreeForGuest } from '../utils/accessControl';
import { slugifyExampleKey } from '../utils/gamificationEngine';
import { shuffleOptions } from '../utils/shuffleOptions';
import {
  playEraserSwoosh,
  playHighlighterSwipe,
  playPageFlip,
  playPencilScratch,
  playStampSlam,
  playWrongThud,
} from '../utils/soundEngine';
import { CitationList } from './CitationList';
import { getArtifactKindLabel, PracticalExampleModal } from './PracticalExampleModal';
import { LessonVisual } from './visuals/VisualRegistry';

interface StudyTabProps {
  lesson: LessonContent;
  prerequisites?: string[];
  isGuest?: boolean;
  playbookChecks: Record<string, boolean>;
  quickChecks: Record<string, string>;
  quickCheckSeeds: Record<string, number>;
  openedExamples?: Record<string, boolean>;
  awardedKeys?: Record<string, number>;
  onInspectPracticalExample?: (exampleTitle: string) => void;
  onTogglePlaybookItem: (itemId: string) => void;
  onSelectQuickCheck: (checkId: string, optionId: string) => void;
  onResetQuickCheck: (checkId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onStartMasteryTest: () => void;
}

function renderChapterBlock(
  block: ChapterBlock,
  key: string,
  openedExamples: Record<string, boolean>,
  onOpenExample: (example: PracticalExample, heading: string) => void
) {
  switch (block.type) {
    case 'quote':
      return (
        <figure key={key} className="historical-quote">
          <div className="historical-quote-badge">
            <Quote size={14} aria-hidden="true" />
            <span>Quote From the Book</span>
          </div>
          <blockquote>“{block.quote}”</blockquote>
          <figcaption>
            — {block.attribution}
            <CitationList citations={[block.citation]} />
          </figcaption>
        </figure>
      );

    case 'concept': {
      const paragraphs = block.body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);

      return (
        <div key={key} className="concept-entry">
          {block.label && <span className="concept-meta-tag">{block.label}</span>}
          <h3>{block.heading}</h3>
          {paragraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className="concept-body">
              {paragraph}
            </p>
          ))}
          {block.bullets && block.bullets.length > 0 && (
            <ul className="concept-bullets">
              {block.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>{bullet}</li>
              ))}
            </ul>
          )}
          {block.takeaway && (
            <div className="concept-takeaway">
              <strong>Key Takeaway:</strong>
              {block.takeaway}
            </div>
          )}
          {block.practicalExample && (() => {
            const exampleSlug = slugifyExampleKey(block.practicalExample.title);
            const exampleEarned = Boolean(openedExamples[exampleSlug]);
            return (
              <div className="concept-action-row">
                <button
                  type="button"
                  className="practical-example-btn"
                  onClick={() => {
                    playPageFlip();
                    onOpenExample(block.practicalExample!, block.heading);
                  }}
                >
                  <span className="practical-example-icon-chip" aria-hidden="true">
                    <ClipboardList size={16} />
                  </span>
                  <span className="practical-example-text">
                    <span className="practical-example-kicker">See Practical Example</span>
                    <span className="practical-example-title">{block.practicalExample.title}</span>
                  </span>
                  <span className="practical-example-tail">
                    <span
                      className="inline-xp-chip tabular-nums"
                      data-earned={exampleEarned ? 'true' : undefined}
                    >
                      {exampleEarned ? `✓ +${XP_VALUES.practicalExample} XP` : `+${XP_VALUES.practicalExample} XP`}
                    </span>
                    <span className="practical-example-kind">
                      {getArtifactKindLabel(block.practicalExample.artifactKind)}
                    </span>
                    <ArrowRight size={15} className="practical-example-arrow" aria-hidden="true" />
                  </span>
                </button>
              </div>
            );
          })()}
          {block.citations.length > 0 && (
            <div className="concept-citations-row">
              <CitationList citations={block.citations} />
            </div>
          )}
        </div>
      );
    }

    case 'visual':
      return <LessonVisual key={key} visualId={block.visualId} />;

    case 'stories':
      return (
        <div key={key} className="stories-group" data-cols={block.items.length > 1 ? '2' : '1'}>
          {block.items.map((story) => (
            <article key={story.title} className="story-inset">
              <div className="story-head-row">
                <span className="story-tag">{story.organization}</span>
              </div>
              <h4>{story.title}</h4>
              <dl className="story-dl">
                <div className="story-dl-row">
                  <dt>Situation</dt>
                  <dd>{story.context}</dd>
                </div>
                <div className="story-dl-row">
                  <dt>What They Did</dt>
                  <dd>{story.mechanism}</dd>
                </div>
              </dl>
              <div className="story-outcome-line">
                <strong>What Happened</strong>
                {story.outcome}
              </div>
              <CitationList citations={story.citations} />
            </article>
          ))}
        </div>
      );

    case 'mistakes':
      return (
        <div key={key} className="mistakes-group">
          {block.items.map((mistake) => (
            <div key={mistake.name} className="mistake-strip">
              <div className="mistake-head">
                <span className="mistake-badge">
                  <AlertTriangle size={12} aria-hidden="true" />
                  <span>Watch Out</span>
                </span>
                <span className="mistake-title">{mistake.name}</span>
              </div>
              <p className="mistake-symptom">{mistake.symptom}</p>
              <div className="mistake-pair">
                <div className="mistake-col">
                  <span className="mistake-col-label">How to Spot It</span>
                  {mistake.spotIt}
                </div>
                <div className="mistake-col" data-kind="fix">
                  <span className="mistake-col-label">How to Fix It</span>
                  {mistake.fixIt}
                </div>
              </div>
              <CitationList citations={mistake.citations} />
            </div>
          ))}
        </div>
      );
  }
}

export function StudyTab({
  lesson,
  prerequisites = [],
  isGuest = false,
  playbookChecks,
  quickChecks,
  quickCheckSeeds,
  openedExamples = {},
  awardedKeys = {},
  onInspectPracticalExample,
  onTogglePlaybookItem,
  onSelectQuickCheck,
  onResetQuickCheck,
  onSelectTopic,
  onStartMasteryTest,
}: StudyTabProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('sec-intro');
  const [activeExample, setActiveExample] = useState<{
    example: PracticalExample;
    heading: string;
  } | null>(null);

  // Close practical example modal if learner navigates to a different topic
  useEffect(() => {
    setActiveExample(null);
  }, [lesson.topicId]);

  // Deterministic scroll-spy updating the sticky chapter-jump bar as the learner reads
  useEffect(() => {
    const ids = ['sec-intro', ...lesson.chapters.map((c) => c.id), 'sec-apply'];

    function syncActiveSection() {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 210) {
          current = id;
        }
      }
      setActiveSectionId(current);
    }

    syncActiveSection();
    window.addEventListener('scroll', syncActiveSection, { passive: true });
    window.addEventListener('resize', syncActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncActiveSection);
      window.removeEventListener('resize', syncActiveSection);
    };
  }, [lesson]);

  function jumpToSection(id: string) {
    playPageFlip();
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const checkedCount = lesson.actionChecklist.items.filter((item) => playbookChecks[item.id]).length;
  const totalChecklist = lesson.actionChecklist.items.length;
  const checklistPct = totalChecklist > 0 ? Math.round((checkedCount / totalChecklist) * 100) : 0;
  const nextTopic = lesson.nextTopicId ? TOPIC_MAP[lesson.nextTopicId] : undefined;

  function handleChecklistToggle(itemId: string, currentlyChecked: boolean) {
    if (!currentlyChecked) {
      playPencilScratch();
      if (checkedCount + 1 === totalChecklist) {
        window.setTimeout(() => playStampSlam(), 290);
      }
    } else {
      playEraserSwoosh();
    }
    onTogglePlaybookItem(itemId);
  }

  return (
    <div className="tabpanel-inner">
      {/* Sticky Notebook Index-Tab Chapter Stepper */}
      <nav className="chapter-jump-bar" aria-label="Lesson chapters">
        <button
          type="button"
          className="chapter-jump-pill"
          data-active={activeSectionId === 'sec-intro' ? 'true' : undefined}
          onClick={() => jumpToSection('sec-intro')}
        >
          <span>Overview</span>
        </button>

        {lesson.chapters.map((ch) => {
          const qcSolved =
            ch.quickCheck && quickChecks[ch.quickCheck.id] === ch.quickCheck.correctOptionId;
          return (
            <button
              key={ch.id}
              type="button"
              className="chapter-jump-pill"
              data-active={activeSectionId === ch.id ? 'true' : undefined}
              onClick={() => jumpToSection(ch.id)}
            >
              <span className="chapter-jump-num">{ch.number}</span>
              <span>{ch.shortNavLabel}</span>
              {qcSolved && <span className="chapter-jump-done" aria-label="Quick check passed" />}
            </button>
          );
        })}

        <button
          type="button"
          className="chapter-jump-pill"
          data-active={activeSectionId === 'sec-apply' ? 'true' : undefined}
          onClick={() => jumpToSection('sec-apply')}
        >
          <span>Compare &amp; Apply</span>
        </button>
      </nav>

      {/* ONE Unified Ruled-Paper Notebook Reading Sheet */}
      <div className="reading-sheet">
        {/* Opening Hook */}
        <section id="sec-intro" className="reading-section">
          <h2 className="hook-heading">{lesson.hook.heading}</h2>
          <p className="hook-problem">{lesson.hook.problem}</p>
          <CitationList citations={lesson.hook.citations} />

          <div className="outcomes-strip">
            <div className="outcomes-title">After this lesson, you will be able to</div>
            <ul className="outcomes-list">
              {lesson.hook.outcomes.map((outcome) => (
                <li key={outcome}>
                  <Check size={16} className="outcomes-check" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Narrative Chapters — Ordered Interleaved Blocks */}
        {lesson.chapters.map((ch) => {
          const selectedQc = ch.quickCheck ? quickChecks[ch.quickCheck.id] : undefined;
          const qcAnswered = Boolean(selectedQc);
          const qcCorrect = Boolean(ch.quickCheck && selectedQc === ch.quickCheck.correctOptionId);

          return (
            <section key={ch.id} id={ch.id} className="reading-section">
              <div className="chapter-opener">
                <span className="chapter-num-display" aria-hidden="true">
                  {ch.number}
                </span>
                <div>
                  <h2>
                    <span className="chapter-underline-marker">{ch.title}</span>
                  </h2>
                  <p className="chapter-lead">{ch.lead}</p>
                </div>
              </div>

              <div className="chapter-flow">
                {ch.blocks.map((block, idx) =>
                  renderChapterBlock(block, `${ch.id}-blk-${idx}`, openedExamples, (example, heading) => {
                    onInspectPracticalExample?.(example.title);
                    setActiveExample({ example, heading });
                  })
                )}

                {/* 1-Question Active-Recall Quick Check (Shuffled Options + Sound Effects) */}
                {ch.quickCheck && (() => {
                  const qc = ch.quickCheck;
                  const qcEarned = awardedKeys[`qc:${lesson.topicId}:${qc.id}`] !== undefined;
                  const shuffledQc = shuffleOptions(qc.id, qc.options, quickCheckSeeds[qc.id] ?? 0);
                  const correctDisplayLetter =
                    shuffledQc.find((item) => item.option.id === qc.correctOptionId)?.displayLetter ??
                    qc.correctOptionId.toUpperCase();

                  return (
                    <div className="quick-check-box" aria-live="polite">
                      <div className="quick-check-top">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <span className="quick-check-pill">
                            <HelpCircle size={12} aria-hidden="true" />
                            <span>Quick Check · Chapter {ch.number}</span>
                          </span>
                          <span
                            className="inline-xp-chip tabular-nums"
                            data-earned={qcEarned ? 'true' : undefined}
                          >
                            {qcEarned ? `✓ +${XP_VALUES.quickCheck} XP` : `+${XP_VALUES.quickCheck} XP`}
                          </span>
                        </div>
                        {qcAnswered && (
                          <button
                            type="button"
                            className="quick-check-retry"
                            onClick={() => {
                              playEraserSwoosh();
                              onResetQuickCheck(qc.id);
                            }}
                          >
                            Reset check
                          </button>
                        )}
                      </div>

                      <p className="quick-check-prompt">{qc.prompt}</p>

                      <div className="quick-check-options">
                        {shuffledQc.map(({ option: opt, displayLetter }) => {
                          const isPicked = selectedQc === opt.id;
                          const isRight = opt.id === qc.correctOptionId;
                          let optState: string | undefined;
                          if (qcAnswered) {
                            if (isRight) optState = 'correct';
                            else if (isPicked) optState = 'wrong';
                          }

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              className={`quick-check-opt${qcAnswered && isPicked && !isRight ? ' animate-wrong-nudge' : ''}`}
                              data-state={optState}
                              disabled={qcAnswered}
                              onClick={() => {
                                if (isRight) {
                                  playHighlighterSwipe();
                                } else {
                                  playWrongThud();
                                }
                                onSelectQuickCheck(qc.id, opt.id);
                              }}
                            >
                              <span className="quiz-option-letter" style={{ marginRight: 0 }}>
                                {displayLetter}
                              </span>
                              <span>{opt.label}</span>
                              <span>
                                {qcAnswered && isRight && (
                                  <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    style={{ color: '#004d26', display: 'block' }}
                                    aria-hidden="true"
                                  >
                                    <path className="ink-draw-check" pathLength={100} d="M4 12.5 L9.5 18 L20 6" />
                                  </svg>
                                )}
                                {qcAnswered && isPicked && !isRight && (
                                  <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    style={{ color: 'var(--color-error)', display: 'block' }}
                                    aria-hidden="true"
                                  >
                                    <path className="ink-draw-x1" pathLength={100} d="M6 6 L18 18" />
                                    <path className="ink-draw-x2" pathLength={100} d="M18 6 L6 18" />
                                  </svg>
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {qcAnswered && (
                        <div className="quick-check-feedback" data-correct={qcCorrect}>
                          <div className="quick-check-feedback-head">
                            <span>
                              {qcCorrect
                                ? 'Spot on!'
                                : `Not quite — Option ${correctDisplayLetter} is the book answer.`}
                            </span>
                          </div>
                          <p>{qc.explanation}</p>
                          <CitationList citations={qc.citations} />
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </section>
          );
        })}

        {/* Compact Reference Ending: How the Authors Compare & Apply This at Work */}
        <section id="sec-apply" className="reading-section">
          <div style={{ marginBottom: 'var(--space-10)' }}>
            <h2 className="reference-heading">How the Authors Compare</h2>
            <p className="study-lead">{lesson.authorComparison.intro}</p>

            <div className="table-scroll">
              <table className="synthesis-table">
                <caption>Side-by-side comparison of each book’s core idea, best use, and limits</caption>
                <thead>
                  <tr>
                    <th scope="col">Book</th>
                    <th scope="col">Main Idea</th>
                    <th scope="col">When to Use It</th>
                    <th scope="col">Where It Breaks</th>
                  </tr>
                </thead>
                <tbody>
                  {lesson.authorComparison.perspectives.map((p) => (
                    <tr key={p.bookShortTitle}>
                      <th scope="row">
                        {p.bookShortTitle}
                        <span className="synthesis-author">
                          {p.author} · {p.location}
                        </span>
                      </th>
                      <td>{p.coreStance}</td>
                      <td>{p.bestAppliedWhen}</td>
                      <td>{p.blindSpotOrLimit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="decision-rule-callout">
              <div className="decision-rule-badge">
                <Sparkles size={14} aria-hidden="true" />
                <span>When to Use Which</span>
              </div>
              <p>{lesson.authorComparison.decisionRule}</p>
            </div>
          </div>

          <div>
            <h2 className="reference-heading">Apply This at Work</h2>
            <p className="study-lead">{lesson.actionChecklist.intro}</p>

            <div className="playbook-header-bar tabular-nums">
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                {checkedCount === totalChecklist
                  ? 'All action steps scribbled off on your team!'
                  : 'Check off each step to scratch it off in pencil (saved in your browser)'}
              </span>
              <div className="playbook-progress-wrap">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: checkedCount === totalChecklist ? 'var(--color-success)' : 'var(--color-ink)',
                  }}
                >
                  {checkedCount} of {totalChecklist} done
                </span>
                <div className="chapter-progress-bar" style={{ width: '5.5rem' }} aria-hidden="true">
                  <div
                    className="chapter-progress-fill"
                    data-complete={checkedCount === totalChecklist ? 'true' : 'false'}
                    style={{ width: `${checklistPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="playbook-list" role="group" aria-label="Action checklist">
              {lesson.actionChecklist.items.map((item) => {
                const isChecked = Boolean(playbookChecks[item.id]);
                return (
                  <div key={item.id} className="playbook-row" data-checked={isChecked}>
                    <span className="pencil-checkbox-box">
                      <input
                        id={item.id}
                        type="checkbox"
                        className="pencil-checkbox-input"
                        checked={isChecked}
                        onChange={() => handleChecklistToggle(item.id, isChecked)}
                      />
                      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          className="pencil-check-path"
                          pathLength={100}
                          d="M4 12.5 L9.5 18 L20 6"
                        />
                      </svg>
                    </span>

                    <label htmlFor={item.id} className="playbook-label">
                      <span className="playbook-action-line">
                        <span className="playbook-phase">{item.phase}</span>
                        <span className="pencil-strike-block">
                          {item.action}
                          <svg
                            className="pencil-strike-svg"
                            viewBox="0 0 300 28"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <path
                              className="pencil-stroke-main"
                              pathLength={100}
                              d="M 2 15 Q 76 9, 152 15 T 298 12"
                            />
                            <path
                              className="pencil-stroke-echo"
                              pathLength={100}
                              d="M 294 19 Q 204 22, 132 13 T 6 19"
                            />
                          </svg>
                        </span>
                      </span>
                      <span className="playbook-verify">{item.verification}</span>
                      <span className="playbook-source">
                        Source: {item.citation.bookShortTitle}, {item.citation.location}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Signature Folded Highlighter-Yellow Page-Number Tab (Interactive Back to Top) */}
        <button
          type="button"
          className="notebook-page-tab"
          title="Back to top of lesson"
          aria-label={`Topic ${lesson.topicId} — scroll back to top`}
          onClick={() => {
            playPageFlip();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {lesson.topicId}
        </button>
      </div>

      <PracticalExampleModal
        example={activeExample?.example ?? null}
        conceptHeading={activeExample?.heading ?? ''}
        onClose={() => setActiveExample(null)}
      />

      {/* Bottom Quiz Handoff & Quiet Up-Next Footer */}
      <footer className="lesson-footer-nav">
        <div className="study-handoff-banner">
          <div>
            <h3>Ready to test what you learned?</h3>
            <p>
              Try {lesson.masteryCheck.questions.length} book-cited questions covering key concepts, real-world
              scenarios, and flawed team plans.
            </p>
          </div>
          <button type="button" className="btn-primary" onClick={onStartMasteryTest}>
            <span>Take the Practice Quiz</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        {prerequisites.length > 0 && (
          <div className="prereq-footer-strip" aria-label="Prerequisite lessons">
            <span className="prereq-footer-label">
              <Link2 size={14} aria-hidden="true" />
              <span>Review prerequisites:</span>
            </span>
            <div className="prereq-footer-links">
              {prerequisites.map((prereqId) => {
                const prev = TOPIC_MAP[prereqId];
                if (!prev) return null;
                return prev.status === 'completed' ? (
                  <button
                    key={prereqId}
                    type="button"
                    className="prereq-footer-btn"
                    onClick={() => onSelectTopic(prereqId)}
                  >
                    <span>{prereqId} · {prev.title}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                ) : (
                  <span key={prereqId} className="prereq-footer-static">
                    {prereqId} · {prev.title}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {nextTopic && (
          <div className="up-next-row">
            <div className="up-next-left">
              <span className="up-next-icon-chip" aria-hidden="true">
                <Compass size={20} />
              </span>
              <div className="up-next-copy">
                <span className="up-next-title">
                  Up Next · {nextTopic.id} {nextTopic.title}
                </span>
                <span className="up-next-sub">{nextTopic.skillSummary}</span>
              </div>
            </div>

            {nextTopic.status === 'completed' ? (
              <button
                type="button"
                className="btn-primary"
                onClick={() => onSelectTopic(nextTopic.id)}
              >
                {isGuest && !isTopicFreeForGuest(nextTopic.id) && (
                  <Lock size={14} aria-hidden="true" />
                )}
                <span>
                  {isGuest && !isTopicFreeForGuest(nextTopic.id)
                    ? 'Create free account to continue'
                    : 'Open next lesson'}
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <span className="topic-upcoming-pill">Upcoming</span>
            )}
          </div>
        )}
      </footer>
    </div>
  );
}
