export type SectionId =
  | 'video'
  | 'transcript'
  | 'vocabulary'
  | 'listening'
  | 'grammar'
  | 'conversation'
  | 'debate'
  | 'games'
  | 'exam'
  | 'progress';

export interface BilingualText {
  es: string;
  hy: string;
}

export interface TranscriptSegment {
  id: number;
  timeLabel: string;
  startSec: number;
  endSec: number;
  es: string;
  hy: string;
}

export interface VocabularyItem {
  id: string;
  es: string;
  hy: string;
  category: string;
  categoryHy: string;
  definition: BilingualText;
  examples: BilingualText[];
  synonyms: string[];
  antonyms: string[];
}

export interface ConversationQuestion {
  id: number;
  question: BilingualText;
  modelAnswer: BilingualText;
  category: BilingualText;
}

export interface DebateExpression {
  id: string;
  es: string;
  hy: string;
  functionLabel: BilingualText;
  example: BilingualText;
}

export interface GrammarExample {
  es: string;
  hy: string;
  fromVideo?: boolean;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  explanation: BilingualText;
}

export interface GrammarExercise {
  id: string;
  type: 'choice' | 'input';
  prompt: BilingualText;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanation: BilingualText;
}

export interface GrammarTopic {
  id: string;
  number: number;
  title: BilingualText;
  formula: string;
  explanation: BilingualText;
  videoExamples: GrammarExample[];
  extraExamples: GrammarExample[];
  mistakes: GrammarMistake[];
  exercises: GrammarExercise[];
}

export interface ListeningTrueFalse {
  id: string;
  statement: BilingualText;
  answer: boolean;
  explanation: BilingualText;
}

export interface ListeningChoice {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface ListeningFill {
  id: string;
  before: string;
  after: string;
  fullEs: string;
  fullHy: string;
  answer: string;
  accepted?: string[];
  hint: BilingualText;
  explanation: BilingualText;
}

export interface ListeningSequenceTask {
  id: string;
  title: BilingualText;
  items: { id: string; es: string; hy: string }[];
  correctOrder: string[];
  explanation: BilingualText;
}

export interface ListeningOpenQuestion {
  id: string;
  question: BilingualText;
  modelAnswer: BilingualText;
  keyIdeas: BilingualText[];
}

export type ExamCategory =
  | 'vocabulario'
  | 'gramatica'
  | 'comprension'
  | 'traduccion_hy_es'
  | 'traduccion_es_hy'
  | 'construccion'
  | 'opinion';

export interface ExamQuestion {
  id: number;
  category: ExamCategory;
  categoryLabel: BilingualText;
  type: 'choice' | 'input' | 'order' | 'essay';
  prompt: BilingualText;
  context?: BilingualText;
  options?: BilingualText[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  correctDisplay?: string;
  scrambledWords?: string[];
  expectedSentence?: string;
  minWords?: number;
  explanation: BilingualText;
}

export interface ExamAttempt {
  dateIso: string;
  grade10: number;
  percent: number;
  correctCount: number;
  errorCount: number;
  elapsedSeconds: number;
  strengths: string[];
  toReview: string[];
}

export interface AppProgress {
  learnedVocabIds: string[];
  bookmarkedTranscriptIds: number[];
  completedGrammarExerciseIds: string[];
  listeningScores: {
    tfCorrect: number;
    mcCorrect: number;
    fillCorrect: number;
    seqCorrect: number;
    openCompleted: number;
    summaryCompleted: boolean;
  };
  conversationAnswers: Record<number, string>;
  usedDebateExpressionIds: string[];
  gamesCompleted: Record<string, { played: number; bestScore: number; completed: boolean }>;
  examHistory: ExamAttempt[];
  sessionNotes: string;
}
