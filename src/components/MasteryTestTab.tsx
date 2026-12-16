import type { LessonContent, TopicQuizProgress } from '../types/course';
import { TOPIC_MAP } from '../data/curriculum';
import { isTopicFreeForGuest } from '../utils/accessControl';
import { NotebookQuizRunner, type QuizCategoryMeta } from './NotebookQuizRunner';

interface MasteryTestTabProps {
  lesson: LessonContent;
  quizProgress?: TopicQuizProgress;
  isVisible?: boolean;
  isGuest?: boolean;
  onSelectTopic?: (topicId: string) => void;
  onSelectOption: (questionId: string, optionId: string) => void;
  onCheckQuestion: (questionId: string) => void;
  onSelectAndCheck: (questionId: string, optionId: string) => void;
  onCheckAll: () => void;
  onResetQuiz: () => void;
}

const CATEGORY_META: QuizCategoryMeta[] = [
  {
    key: 'conceptual',
    badge: 'Part 1',
    title: 'Key Concepts',
    subtitle: 'Check whether you understand the core ideas and distinctions from the books.',
  },
  {
    key: 'scenario',
    badge: 'Part 2',
    title: 'Real-World Scenarios',
    subtitle: 'Apply what you learned to realistic product team situations and trade-offs.',
  },
  {
    key: 'anti-pattern',
    badge: 'Part 3',
    title: 'Spot the Mistake',
    subtitle: 'Find the structural flaws hidden inside realistic team plans and charters.',
  },
];

export function MasteryTestTab({
  lesson,
  quizProgress,
  isVisible = true,
  isGuest = false,
  onSelectTopic,
  onSelectOption,
  onCheckQuestion,
  onSelectAndCheck,
  onCheckAll,
  onResetQuiz,
}: MasteryTestTabProps) {
  const nextTopicId = lesson.nextTopicId;
  const pillarId = TOPIC_MAP[lesson.topicId]?.pillarId;
  const shouldGateNext =
    Boolean(isGuest && nextTopicId && !isTopicFreeForGuest(nextTopicId) && onSelectTopic);

  return (
    <NotebookQuizRunner
      quizKey={`lesson-${lesson.topicId}`}
      title="Practice Quiz"
      subtitle={`Answer one by one in Focus Mode or review every question below. Pass score: ${lesson.masteryCheck.passingPercentage}%.`}
      questions={lesson.masteryCheck.questions}
      passingPercentage={lesson.masteryCheck.passingPercentage}
      questionPrefix="Q"
      categories={CATEGORY_META}
      progress={quizProgress}
      isVisible={isVisible}
      isSignedIn={!isGuest}
      mobileStickyFooter
      analyticsContext={{ kind: 'lesson', id: lesson.topicId, pillarId }}
      completionAction={
        shouldGateNext && nextTopicId && onSelectTopic
          ? {
              label: `Create free account to unlock Lesson ${nextTopicId}`,
              onClick: () => onSelectTopic(nextTopicId),
            }
          : undefined
      }
      onSelectOption={onSelectOption}
      onCheckQuestion={onCheckQuestion}
      onSelectAndCheck={onSelectAndCheck}
      onCheckAll={onCheckAll}
      onReset={onResetQuiz}
    />
  );
}
