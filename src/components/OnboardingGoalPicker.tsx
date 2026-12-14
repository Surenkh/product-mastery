import { BookOpen, Cpu, Sparkles, Zap } from 'lucide-react';
import type { OnboardingGoal } from '../lib/cloudData';

interface OnboardingGoalPickerProps {
  onSelect: (goal: OnboardingGoal) => void;
  savingGoal: OnboardingGoal | null;
  error: string | null;
}

const OPTIONS: Array<{
  id: OnboardingGoal;
  icon: typeof BookOpen;
  title: string;
  description: string;
  destination: string;
}> = [
  {
    id: 'pm-foundations',
    icon: BookOpen,
    title: 'PM Foundations',
    description: 'Start with Pillar 1: operating models, discovery, and human-centered design.',
    destination: 'Pillar 1 · Lesson 1.1',
  },
  {
    id: 'ai-for-pm',
    icon: Cpu,
    title: 'AI for PMs',
    description: 'Start with AI Course 01: machine learning, deep learning, and generative AI.',
    destination: 'AI Course 01',
  },
  {
    id: 'practice-drills',
    icon: Zap,
    title: 'Practice Drills',
    description: 'Start in the Quiz Arena with scenario-based product judgment drills.',
    destination: 'Quiz Arena',
  },
];

export function OnboardingGoalPicker({
  onSelect,
  savingGoal,
  error,
}: OnboardingGoalPickerProps) {
  return (
    <div className="onboarding-overlay">
      <section
        className="onboarding-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-heading"
      >
        <div className="onboarding-kicker">
          <Sparkles size={14} aria-hidden="true" />
          <span>Your first step</span>
        </div>
        <h2 id="onboarding-heading">What do you want to get better at first?</h2>
        <p className="onboarding-lead">
          Pick one goal and we will take you straight to the right starting point. You can explore
          all three paths at any time.
        </p>
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}
        <div className="onboarding-options">
          {OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                type="button"
                className="onboarding-option"
                disabled={Boolean(savingGoal)}
                onClick={() => onSelect(option.id)}
              >
                <span className="onboarding-option-icon" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <span className="onboarding-option-copy">
                  <strong>{option.title}</strong>
                  <span>{option.description}</span>
                  <em>Opens {option.destination}</em>
                </span>
              </button>
            );
          })}
        </div>
        {savingGoal && <p className="onboarding-saving">Saving your goal…</p>}
      </section>
    </div>
  );
}
