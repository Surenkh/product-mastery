import { useEffect, useState, type ComponentType } from 'react';
import { ArrowRight, BookOpen, Cpu, X, Zap } from 'lucide-react';
import type { OnboardingGoal } from '../lib/cloudData';
import { BrandEmblem } from './BrandEmblem';
import {
  AiHubIllustration,
  ArenaIllustration,
  CourseIllustration,
} from './onboarding/OnboardingIllustrations';

interface OnboardingGoalPickerProps {
  onSelect: (goal: OnboardingGoal) => void;
  onClose: () => void;
  savingGoal: OnboardingGoal | null;
  error: string | null;
}

const OPTIONS: Array<{
  id: OnboardingGoal;
  label: string;
  icon: typeof BookOpen;
  illustration: ComponentType;
}> = [
  {
    id: 'pm-foundations',
    label: 'Product Course',
    icon: BookOpen,
    illustration: CourseIllustration,
  },
  {
    id: 'ai-for-pm',
    label: 'AI Hub',
    icon: Cpu,
    illustration: AiHubIllustration,
  },
  {
    id: 'practice-drills',
    label: 'Quiz Arena',
    icon: Zap,
    illustration: ArenaIllustration,
  },
];

export function OnboardingGoalPicker({
  onSelect,
  onClose,
  savingGoal,
  error,
}: OnboardingGoalPickerProps) {
  const [selectedGoal, setSelectedGoal] = useState<OnboardingGoal>('pm-foundations');
  const selectedOption =
    OPTIONS.find((option) => option.id === selectedGoal) ?? OPTIONS[0];
  const isSaving = Boolean(savingGoal);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !savingGoal) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, savingGoal]);

  return (
    <div className="onboarding-overlay onboarding-welcome-overlay">
      <section
        className="onboarding-welcome-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-heading"
        aria-describedby="onboarding-subtitle"
      >
        <button
          type="button"
          className="onboarding-welcome-close"
          aria-label="Close onboarding"
          disabled={isSaving}
          onClick={onClose}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <header className="onboarding-welcome-header">
          <span className="onboarding-welcome-emblem">
            <BrandEmblem size={76} />
          </span>
          <div className="onboarding-welcome-heading">
            <h2 id="onboarding-heading">Hello! Thank You for Joining</h2>
            <p id="onboarding-subtitle">
              Welcome to Product Mastery — choose where to begin or close to explore.
            </p>
          </div>
        </header>

        <div className="onboarding-illustration-frame">
          <div className="onboarding-illustration-stack">
            {OPTIONS.map((option) => {
              const Illustration = option.illustration;
              const active = option.id === selectedGoal;
              return (
                <div
                  key={option.id}
                  className="onboarding-pane"
                  data-active={active ? 'true' : 'false'}
                  aria-hidden={!active}
                >
                  <Illustration />
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="onboarding-path-picker"
          role="group"
          aria-label="Choose where to begin"
        >
          {OPTIONS.map((option) => {
            const Icon = option.icon;
            const selected = option.id === selectedGoal;
            return (
              <button
                key={option.id}
                type="button"
                className="onboarding-path-pill"
                data-path={option.id}
                aria-pressed={selected}
                disabled={isSaving}
                onClick={() => setSelectedGoal(option.id)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {error ? (
          <div className="auth-error onboarding-welcome-error" role="alert">
            {error}
          </div>
        ) : null}

        <footer className="onboarding-welcome-footer">
          {savingGoal ? (
            <p className="onboarding-welcome-saving" role="status">
              Saving your goal…
            </p>
          ) : null}
          <button
            type="button"
            className="onboarding-start-btn"
            disabled={isSaving}
            aria-busy={isSaving}
            aria-label={`Start ${selectedOption?.label ?? 'learning'}`}
            onClick={() => {
              if (!isSaving) onSelect(selectedGoal);
            }}
          >
            <span>Start</span>
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </footer>
      </section>
    </div>
  );
}
