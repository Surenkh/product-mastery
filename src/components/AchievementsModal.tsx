import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Lock, X } from 'lucide-react';
import type { AchievementCategory, CourseProgressState } from '../types/course';
import { evaluateAchievements } from '../utils/gamificationEngine';
import { playPageFlip } from '../utils/soundEngine';
import { AchievementBadgeSvg } from './graphics/AchievementBadgeSvg';

interface AchievementsModalProps {
  open: boolean;
  progress: CourseProgressState;
  onClose: () => void;
}

type FilterTab = 'all' | AchievementCategory;

const FILTER_TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'course', label: 'Course' },
  { id: 'ai-hub', label: 'AI Hub' },
  { id: 'practice', label: 'Practice' },
  { id: 'arena', label: 'Quiz Arena' },
  { id: 'streaks', label: 'Streaks' },
  { id: 'milestones', label: 'Milestones' },
];

function formatUnlockDate(iso: string | null): string {
  if (!iso) return 'Unlocked';
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Unlocked';
  }
}

export function AchievementsModal({ open, progress, onClose }: AchievementsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<FilterTab>('all');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setFilter('all');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) {
    return (
      <dialog ref={dialogRef} className="example-modal achievements-modal" aria-label="Achievements" />
    );
  }

  const allBadges = evaluateAchievements(progress);
  const unlockedTotal = allBadges.filter((b) => b.unlocked).length;
  const visibleBadges =
    filter === 'all' ? allBadges : allBadges.filter((b) => b.definition.category === filter);

  return (
    <dialog
      ref={dialogRef}
      className="example-modal achievements-modal"
      aria-labelledby="achievements-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        playPageFlip();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          playPageFlip();
          onClose();
        }
      }}
    >
      <div className="example-modal-card achievements-modal-card">
        <header className="example-modal-header">
          <div className="example-modal-head-copy">
            <div className="example-modal-badges" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="example-modal-tag">
                <Award size={12} aria-hidden="true" />
                <span>Collector Notebook Badges</span>
              </span>
              <span className="achievements-count-pill tabular-nums">
                {unlockedTotal} / {allBadges.length} Unlocked
              </span>
            </div>
            <h2 id="achievements-modal-title">All Achievements</h2>
            <p className="example-modal-source">
              Earn custom hand-inked badges by completing quick checks, worked examples, full
              lessons, Quiz Arena drills, and daily streaks.
            </p>
          </div>

          <button
            type="button"
            className="icon-action-btn"
            aria-label="Close achievements gallery"
            autoFocus
            onClick={() => {
              playPageFlip();
              onClose();
            }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="achievements-filter-bar" role="tablist" aria-label="Filter badges by category">
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? allBadges.length
                : allBadges.filter((b) => b.definition.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                className="achievements-filter-pill"
                aria-selected={filter === tab.id}
                data-active={filter === tab.id ? 'true' : undefined}
                onClick={() => {
                  playPageFlip();
                  setFilter(tab.id);
                }}
              >
                <span>{tab.label}</span>
                <span className="achievements-filter-count tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="example-modal-body achievements-modal-body">
          <div className="achievements-grid">
            {visibleBadges.map((item) => (
              <article
                key={item.definition.id}
                className="achievement-card"
                data-unlocked={item.unlocked ? 'true' : 'false'}
              >
                <div className="achievement-card-art">
                  <AchievementBadgeSvg
                    art={item.definition.id}
                    unlocked={item.unlocked}
                    size={62}
                  />
                </div>
                <div className="achievement-card-content">
                  <div className="achievement-card-top">
                    <span className="achievement-category-tag">
                      {item.definition.categoryLabel}
                    </span>
                    {item.unlocked ? (
                      <span className="achievement-status-pill is-unlocked">
                        <CheckCircle2 size={11} aria-hidden="true" />
                        <span>{formatUnlockDate(item.unlockedAt)}</span>
                      </span>
                    ) : (
                      <span className="achievement-status-pill">
                        <Lock size={11} aria-hidden="true" />
                        <span>Locked</span>
                      </span>
                    )}
                  </div>
                  <h3 className="achievement-card-title">{item.definition.title}</h3>
                  <p className="achievement-card-desc">{item.definition.description}</p>
                  <div className="achievement-progress-row tabular-nums">
                    <div className="achievement-progress-track" aria-hidden="true">
                      <div
                        className="achievement-progress-fill"
                        data-complete={item.unlocked ? 'true' : 'false'}
                        style={{ width: `${Math.max(item.unlocked ? 100 : item.pct, item.current > 0 ? 8 : 0)}%` }}
                      />
                    </div>
                    <span className="achievement-progress-label">
                      {item.current.toLocaleString()} / {item.target.toLocaleString()}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="example-modal-footer">
          <span className="achievements-footer-hint">
            All badges sync automatically with your account progress.
          </span>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              playPageFlip();
              onClose();
            }}
          >
            Done
          </button>
        </footer>
      </div>
    </dialog>
  );
}
