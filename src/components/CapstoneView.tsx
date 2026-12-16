import { ArrowLeft } from 'lucide-react';
import type { CurriculumPillar, PillarCapstone, TopicQuizProgress } from '../types/course';
import { NotebookQuizRunner } from './NotebookQuizRunner';

interface CapstoneViewProps {
  pillar: CurriculumPillar;
  capstone: PillarCapstone;
  progress?: TopicQuizProgress;
  isSignedIn: boolean;
  onSelectOption: (questionId: string, optionId: string) => void;
  onCheckQuestion: (questionId: string) => void;
  onSelectAndCheck: (questionId: string, optionId: string) => void;
  onCheckAll: () => void;
  onReset: () => void;
  onBackOverview: () => void;
}

export function CapstoneView({
  pillar,
  capstone,
  progress,
  isSignedIn,
  onSelectOption,
  onCheckQuestion,
  onSelectAndCheck,
  onCheckAll,
  onReset,
  onBackOverview,
}: CapstoneViewProps) {
  return (
    <article className="lesson-container" data-pillar={pillar.id}>
      <header className="chapter-hero">
        <div className="chapter-hero-inner">
          <div className="chapter-heading-row">
            <span className="chapter-id-badge">P{pillar.number} Capstone</span>
            <h1 id="main-heading" className="chapter-heading" tabIndex={-1}>
              {capstone.title}
            </h1>
          </div>
          <p className="chapter-tagline">{capstone.tagline}</p>

          <div className="chapter-meta-row" style={{ marginBottom: 0 }}>
            <button type="button" className="btn-secondary" onClick={onBackOverview}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Course Map</span>
            </button>
          </div>
        </div>
      </header>

      <NotebookQuizRunner
        quizKey={`capstone-${pillar.id}`}
        title={`Pillar ${pillar.number} Synthesis Capstone`}
        subtitle={`Connects lessons ${pillar.topics[0].id}–${pillar.topics[pillar.topics.length - 1].id}. Pass score: ${capstone.passingPercentage}%.`}
        questions={capstone.questions}
        passingPercentage={capstone.passingPercentage}
        questionPrefix="C"
        progress={progress}
        isVisible={true}
        isSignedIn={isSignedIn}
        mobileStickyFooter
        analyticsContext={{ kind: 'capstone', id: pillar.id, pillarId: pillar.id }}
        onSelectOption={onSelectOption}
        onCheckQuestion={onCheckQuestion}
        onSelectAndCheck={onSelectAndCheck}
        onCheckAll={onCheckAll}
        onReset={onReset}
      />
    </article>
  );
}
