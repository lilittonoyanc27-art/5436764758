import React, { useState } from 'react';
import { Award, RotateCcw, Trash2 } from 'lucide-react';
import { AppProgress, SectionId } from './types';
import { VOCABULARY_ITEMS } from './dataVocabulary';
import { CONVERSATION_QUESTIONS, DEBATE_EXPRESSIONS } from './dataConversation';
import { TranslatableText } from './TranslatableText';

interface SectionProgressProps {
  progress: AppProgress;
  onUpdateNotes: (notes: string) => void;
  onResetAll: () => void;
  onNavigate: (section: SectionId) => void;
}

export const SectionProgress: React.FC<SectionProgressProps> = ({
  progress,
  onUpdateNotes,
  onResetAll,
  onNavigate,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const vocabPct = Math.round(
    (progress.learnedVocabIds.length / VOCABULARY_ITEMS.length) * 100
  );
  const grammarPct = Math.round(
    (progress.completedGrammarExerciseIds.length / 50) * 100
  );
  const listeningTotal =
    progress.listeningScores.tfCorrect +
    progress.listeningScores.mcCorrect +
    progress.listeningScores.fillCorrect +
    progress.listeningScores.seqCorrect +
    progress.listeningScores.openCompleted +
    (progress.listeningScores.summaryCompleted ? 1 : 0);
  const listeningPct = Math.round((listeningTotal / 41) * 100);

  const conversationAnswered = Object.values(progress.conversationAnswers).filter(
    (v) => v.trim().length > 0
  ).length;
  const conversationPct = Math.round(
    (conversationAnswered / CONVERSATION_QUESTIONS.length) * 100
  );
  const debatePct = Math.round(
    (progress.usedDebateExpressionIds.length / DEBATE_EXPRESSIONS.length) * 100
  );
  const gamesPlayedCount = Object.values(progress.gamesCompleted).filter(
    (g) => g.completed
  ).length;
  const gamesPct = Math.round((gamesPlayedCount / 12) * 100);

  const bestExam =
    progress.examHistory.length > 0
      ? Math.max(...progress.examHistory.map((e) => e.grade10))
      : null;

  const overallPct = Math.round(
    (vocabPct +
      grammarPct +
      listeningPct +
      conversationPct +
      debatePct +
      gamesPct +
      (bestExam !== null ? bestExam * 10 : 0)) /
      7
  );

  const modules: {
    section: SectionId;
    title: string;
    titleHy: string;
    metric: string;
    pct: number;
  }[] = [
    {
      section: 'vocabulary',
      title: 'Vocabulario interactivo',
      titleHy: 'Ինտերակտիվ բառարան',
      metric: `${progress.learnedVocabIds.length} / ${VOCABULARY_ITEMS.length} aprendidas`,
      pct: vocabPct,
    },
    {
      section: 'grammar',
      title: 'Gramática contextual',
      titleHy: 'Համատեքստային քերականություն',
      metric: `${progress.completedGrammarExerciseIds.length} / 50 ejercicios`,
      pct: grammarPct,
    },
    {
      section: 'listening',
      title: 'Comprensión auditiva',
      titleHy: 'Լսողական ընկալում',
      metric: `${listeningTotal} / 41 puntos`,
      pct: listeningPct,
    },
    {
      section: 'conversation',
      title: 'Conversación guiada',
      titleHy: 'Ուղղորդված զրույց',
      metric: `${conversationAnswered} / 25 notas guardadas`,
      pct: conversationPct,
    },
    {
      section: 'debate',
      title: 'Expresiones de debate',
      titleHy: 'Բանավեճի արտահայտություններ',
      metric: `${progress.usedDebateExpressionIds.length} / 18 practicadas`,
      pct: debatePct,
    },
    {
      section: 'games',
      title: 'Sala de juegos',
      titleHy: 'Խաղերի բաժին',
      metric: `${gamesPlayedCount} / 12 completados`,
      pct: gamesPct,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Overview Header */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs text-[#D8B46E]">
            Seguimiento guardado automáticamente en este navegador
          </p>
          <TranslatableText
            as="h2"
            es="Mi progreso en la unidad"
            hy="Իմ առաջընթացը թեմայում"
            darkSurface
            esClassName="font-serif text-3xl text-[#FAF6F0]"
          />
          <TranslatableText
            es="Consulta el avance real de cada sección, revisa los resultados del examen final y anota objetivos para la próxima clase."
            hy="Տես յուրաքանչյուր բաժնի իրական առաջընթացը, ստուգիր ամփոփիչ քննության արդյունքները և գրիր հաջորդ դասի նպատակները։"
            darkSurface
            esClassName="text-sm text-[#F2EAE0]/85 max-w-xl"
          />
        </div>

        <div className="rounded-xl bg-[#290810]/75 border border-[#D8B46E]/35 px-6 py-5 text-center shrink-0 min-w-[170px]">
          <p className="text-xs text-[#E7CB91]">Dominio global</p>
          <p className="font-mono text-4xl font-semibold text-[#FAF6F0] tabular-nums mt-1">
            {overallPct}%
          </p>
          <p className="text-xs text-[#D8B46E] mt-1 tabular-nums">
            {bestExam !== null ? `Mejor examen: ${bestExam}/10` : 'Examen pendiente'}
          </p>
        </div>
      </div>

      {/* Module Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((m) => (
          <div
            key={m.section}
            className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <TranslatableText
                  es={m.title}
                  hy={m.titleHy}
                  esClassName="font-serif text-lg font-semibold text-[#3E0D19]"
                />
                <span className="font-mono text-sm font-semibold text-[#6E1A2E] tabular-nums">
                  {m.pct}%
                </span>
              </div>
              <p className="text-xs text-[#6B5459] tabular-nums">{m.metric}</p>
            </div>

            <div className="space-y-3">
              <div className="h-2 rounded-full bg-[#F2EAE0] overflow-hidden">
                <div
                  className="h-full bg-[#6E1A2E] transition-all duration-300"
                  style={{ width: `${Math.min(100, m.pct)}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate(m.section)}
                className="text-xs font-semibold text-[#8A6222] hover:text-[#3E0D19] underline underline-offset-4"
              >
                Abrir sección
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Exam History */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <TranslatableText
            as="h3"
            es="Historial del examen final"
            hy="Ամփոփիչ քննության պատմություն"
            esClassName="font-serif text-xl text-[#3E0D19]"
          />
          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="px-3.5 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424]"
          >
            Ir al examen
          </button>
        </div>

        {progress.examHistory.length === 0 ? (
          <TranslatableText
            es="Todavía no has completado el examen final de 30 preguntas."
            hy="Դեռ չես անցել 30 հարցից բաղկացած ամփոփիչ քննությունը։"
            esClassName="text-sm text-[#6B5459]"
          />
        ) : (
          <div className="divide-y divide-[#E4D6C5]">
            {progress.examHistory.map((attempt, idx) => (
              <div
                key={idx}
                className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-[#A87A30]" />
                  <span className="font-mono font-semibold text-[#3E0D19] tabular-nums">
                    {attempt.grade10} / 10 ({attempt.percent}%)
                  </span>
                  <span className="text-xs text-[#6B5459] tabular-nums">
                    · {attempt.correctCount} aciertos · {attempt.errorCount} errores
                  </span>
                </div>
                <span className="font-mono text-xs text-[#8E7A7F] tabular-nums">
                  {new Date(attempt.dateIso).toLocaleDateString('es-ES')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Teacher & Student Session Notes */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-3">
        <TranslatableText
          as="h3"
          es="Cuaderno de clase (profesor y estudiante)"
          hy="Դասի նոթատետր (ուսուցիչ և ուսանող)"
          esClassName="font-serif text-xl text-[#3E0D19]"
        />
        <TranslatableText
          es="Anota expresiones nuevas, correcciones de pronunciación o temas pendientes para la próxima sesión."
          hy="Գրիր նոր արտահայտություններ, արտասանության ուղղումներ կամ հաջորդ դասի համար մնացած թեմաները։"
          esClassName="text-xs text-[#6B5459]"
        />
        <textarea
          rows={4}
          value={progress.sessionNotes}
          onChange={(e) => onUpdateNotes(e.target.value)}
          placeholder="Escribe aquí las observaciones de la sesión..."
          className="w-full rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-3.5 text-sm text-[#241418] placeholder:text-[#8E7A7F]"
        />
      </div>

      {/* Full Reset with Inline Confirmation */}
      <div className="rounded-xl border border-[#E7B8C1] bg-[#FDF7F8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <TranslatableText
            es="Restablecimiento completo del progreso"
            hy="Ամբողջ առաջընթացի զրոյացում"
            esClassName="font-serif text-lg font-semibold text-[#6E1A2E]"
          />
          <TranslatableText
            es="Borra todas las tarjetas aprendidas, notas, puntuaciones de juegos y resultados de exámenes guardados localmente."
            hy="Ջնջում է բոլոր սովորած քարտերը, նշումները, խաղերի միավորները և քննությունների արդյունքները։"
            esClassName="text-xs text-[#6B5459]"
          />
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#87233B] text-[#6E1A2E] text-xs sm:text-sm font-semibold hover:bg-[#6E1A2E] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar todo el progreso</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-3.5 py-2 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-xs font-medium text-[#3E0D19]"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setConfirmingReset(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Confirmar borrado</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
