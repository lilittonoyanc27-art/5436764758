import { useCallback, useEffect, useState } from 'react';
import { AppProgress, ExamAttempt } from './types';

const STORAGE_KEY = 'inteligencia_soledad_b1b2_progress_v1';

export const DEFAULT_PROGRESS: AppProgress = {
  learnedVocabIds: [],
  bookmarkedTranscriptIds: [],
  completedGrammarExerciseIds: [],
  listeningScores: {
    tfCorrect: 0,
    mcCorrect: 0,
    fillCorrect: 0,
    seqCorrect: 0,
    openCompleted: 0,
    summaryCompleted: false,
  },
  conversationAnswers: {},
  usedDebateExpressionIds: [],
  gamesCompleted: {},
  examHistory: [],
  sessionNotes: '',
};

function loadProgress(): AppProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      listeningScores: {
        ...DEFAULT_PROGRESS.listeningScores,
        ...(parsed.listeningScores ?? {}),
      },
      conversationAnswers: parsed.conversationAnswers ?? {},
      gamesCompleted: parsed.gamesCompleted ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useAppProgress() {
  const [progress, setProgress] = useState<AppProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleVocabLearned = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.learnedVocabIds.includes(id);
      return {
        ...prev,
        learnedVocabIds: exists
          ? prev.learnedVocabIds.filter((item) => item !== id)
          : [...prev.learnedVocabIds, id],
      };
    });
  }, []);

  const toggleTranscriptBookmark = useCallback((id: number) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedTranscriptIds.includes(id);
      return {
        ...prev,
        bookmarkedTranscriptIds: exists
          ? prev.bookmarkedTranscriptIds.filter((item) => item !== id)
          : [...prev.bookmarkedTranscriptIds, id],
      };
    });
  }, []);

  const markGrammarExerciseCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.completedGrammarExerciseIds.includes(id)) return prev;
      return {
        ...prev,
        completedGrammarExerciseIds: [...prev.completedGrammarExerciseIds, id],
      };
    });
  }, []);

  const updateListeningScores = useCallback(
    (patch: Partial<AppProgress['listeningScores']>) => {
      setProgress((prev) => ({
        ...prev,
        listeningScores: {
          ...prev.listeningScores,
          ...patch,
        },
      }));
    },
    []
  );

  const saveConversationAnswer = useCallback((questionId: number, text: string) => {
    setProgress((prev) => ({
      ...prev,
      conversationAnswers: {
        ...prev.conversationAnswers,
        [questionId]: text,
      },
    }));
  }, []);

  const toggleDebateExpressionUsed = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.usedDebateExpressionIds.includes(id);
      return {
        ...prev,
        usedDebateExpressionIds: exists
          ? prev.usedDebateExpressionIds.filter((item) => item !== id)
          : [...prev.usedDebateExpressionIds, id],
      };
    });
  }, []);

  const recordGameResult = useCallback(
    (gameId: string, score: number, completed = true) => {
      setProgress((prev) => {
        const existing = prev.gamesCompleted[gameId] ?? {
          played: 0,
          bestScore: 0,
          completed: false,
        };
        return {
          ...prev,
          gamesCompleted: {
            ...prev.gamesCompleted,
            [gameId]: {
              played: existing.played + 1,
              bestScore: Math.max(existing.bestScore, score),
              completed: existing.completed || completed,
            },
          },
        };
      });
    },
    []
  );

  const recordExamAttempt = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 10),
    }));
  }, []);

  const updateSessionNotes = useCallback((notes: string) => {
    setProgress((prev) => ({ ...prev, sessionNotes: notes }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    progress,
    toggleVocabLearned,
    toggleTranscriptBookmark,
    markGrammarExerciseCompleted,
    updateListeningScores,
    saveConversationAnswer,
    toggleDebateExpressionUsed,
    recordGameResult,
    recordExamAttempt,
    updateSessionNotes,
    resetAllProgress,
  };
}
