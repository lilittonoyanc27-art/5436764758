import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Eye,
  EyeOff,
  Languages,
  PenLine,
  Shuffle,
  Volume2,
  Check,
} from 'lucide-react';
import {
  CONVERSATION_QUESTIONS,
  TEACHER_FOLLOWUP_QUESTIONS,
} from './dataConversation';
import { APP_IMAGES } from './dataTranscript';
import {
  ImageWithFallback,
  TranslatableText,
  useTranslationContext,
} from './TranslatableText';
import { speakSpanish } from './speech';

interface SectionConversationProps {
  savedAnswers: Record<number, string>;
  onSaveAnswer: (questionId: number, text: string) => void;
}

export const SectionConversation: React.FC<SectionConversationProps> = ({
  savedAnswers,
  onSaveAnswer,
}) => {
  const { showAllTranslations, globalEpoch } = useTranslationContext();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [showQuestionTranslation, setShowQuestionTranslation] = useState(
    showAllTranslations
  );
  const [showMyAnswerBox, setShowMyAnswerBox] = useState(false);

  const current = CONVERSATION_QUESTIONS[currentIndex];
  const answeredCount = Object.values(savedAnswers).filter(
    (v) => v.trim().length > 0
  ).length;

  useEffect(() => {
    setShowQuestionTranslation(showAllTranslations);
  }, [showAllTranslations, globalEpoch]);

  const goToQuestion = (idx: number) => {
    setCurrentIndex(idx);
    setShowModel(false);
    setShowQuestionTranslation(showAllTranslations);
  };

  const handleNext = () => {
    goToQuestion((currentIndex + 1) % CONVERSATION_QUESTIONS.length);
  };

  const handleRandom = () => {
    let next = currentIndex;
    while (next === currentIndex) {
      next = Math.floor(Math.random() * CONVERSATION_QUESTIONS.length);
    }
    goToQuestion(next);
  };

  return (
    <div className="space-y-6">
      {/* Header with Editorial Illustration */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center space-y-2.5">
          <div className="text-xs text-[#8A6222] flex flex-wrap items-center gap-2 tabular-nums">
            <span>25 preguntas de conversación B1–B2</span>
            <span aria-hidden="true">·</span>
            <span>Respuestas escritas: {answeredCount} / 25</span>
          </div>
          <TranslatableText
            as="h2"
            es="Conversación guiada profesor–alumno"
            hy="Ուսուցիչ–ուսանող ուղղորդված զրույց"
            esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
          />
          <TranslatableText
            es="Responde primero con tus propias palabras y después consulta la respuesta modelo. Usa las preguntas de seguimiento del profesor para profundizar en cada idea."
            hy="Նախ պատասխանիր քո բառերով, ապա բացիր օրինակելի պատասխանը։ Օգտագործիր ուսուցչի լրացուցիչ հարցերը՝ յուրաքանչյուր միտքը խորացնելու համար։"
            esClassName="text-sm text-[#6B5459] leading-relaxed"
          />
        </div>
        <div className="lg:col-span-4 relative min-h-[160px]">
          <ImageWithFallback
            src={APP_IMAGES.dialogue}
            alt="Salón de diálogo intelectual"
            fallbackTitle="Diálogo y reflexión"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Question Card + Teacher Follow-ups */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Active Card */}
        <div className="xl:col-span-8 space-y-5">
          <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A6222]">
              <span className="font-mono font-semibold tabular-nums">
                Pregunta {current.id} de {CONVERSATION_QUESTIONS.length}
              </span>
              <TranslatableText
                inline
                es={current.category.es}
                hy={current.category.hy}
                esClassName="text-xs text-[#8A6222]"
              />
            </div>

            {/* Question itself (clickable to toggle Armenian) */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setShowQuestionTranslation((p) => !p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setShowQuestionTranslation((p) => !p);
                }
              }}
              className="cursor-pointer space-y-3 group"
            >
              <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-snug text-[#3E0D19] group-hover:text-[#6E1A2E] transition-colors">
                {current.question.es}
              </h3>
              {showQuestionTranslation && (
                <p className="font-armenian text-base text-[#591424] bg-[#F7EFE0] border border-[#E4D6C5] rounded-lg px-4 py-2.5">
                  {current.question.hy}
                </p>
              )}
            </div>

            {/* Required 6 Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#E4D6C5]">
              <button
                type="button"
                onClick={() => setShowModel((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs sm:text-sm font-medium hover:bg-[#591424] transition-colors whitespace-nowrap"
              >
                {showModel ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
                <span>Ver respuesta modelo</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQuestionTranslation((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C49645] text-[#591424] text-xs sm:text-sm font-medium hover:bg-[#F7EFE0] transition-colors whitespace-nowrap"
              >
                <Languages className="w-4 h-4" />
                <span>Mostrar traducción</span>
              </button>

              <button
                type="button"
                onClick={() => speakSpanish(current.question.es)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] text-[#3E0D19] text-xs sm:text-sm font-medium hover:bg-[#F2EAE0] transition-colors whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4 text-[#8A6222]" />
                <span>Escuchar pregunta</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMyAnswerBox((p) => !p)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  showMyAnswerBox || savedAnswers[current.id]?.trim()
                    ? 'border-[#6E1A2E] bg-[#F6E9EC] text-[#3E0D19]'
                    : 'border-[#E4D6C5] bg-[#FAF6F0] text-[#3E0D19] hover:bg-[#F2EAE0]'
                }`}
              >
                <PenLine className="w-4 h-4" />
                <span>Mi respuesta</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] text-[#3E0D19] text-xs sm:text-sm font-medium hover:bg-[#F2EAE0] transition-colors whitespace-nowrap"
              >
                <span>Siguiente pregunta</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleRandom}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] text-[#3E0D19] text-xs sm:text-sm font-medium hover:bg-[#F2EAE0] transition-colors whitespace-nowrap"
              >
                <Shuffle className="w-4 h-4 text-[#8A6222]" />
                <span>Pregunta aleatoria</span>
              </button>
            </div>

            {/* Student's Own Answer Box */}
            {showMyAnswerBox && (
              <div className="rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <TranslatableText
                    inline
                    es="Tus notas y respuesta personal"
                    hy="Քո նշումները և անձնական պատասխանը"
                    esClassName="text-xs font-semibold text-[#591424]"
                  />
                  {savedAnswers[current.id]?.trim() && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#2D6A4F]">
                      <Check className="w-3.5 h-3.5" />
                      Guardado
                    </span>
                  )}
                </div>
                <textarea
                  rows={4}
                  value={savedAnswers[current.id] ?? ''}
                  onChange={(e) => onSaveAnswer(current.id, e.target.value)}
                  placeholder="Escribe tus ideas principales o tu respuesta completa en español..."
                  className="w-full rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] p-3 text-sm text-[#241418] placeholder:text-[#8E7A7F]"
                />
              </div>
            )}

            {/* Model Answer (Hidden until clicked) */}
            {showModel && (
              <div className="rounded-xl border border-[#C49645] bg-[#F7EFE0]/75 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <TranslatableText
                    inline
                    es="Respuesta modelo (haz clic para ver la traducción al armenio)"
                    hy="Օրինակելի պատասխան (սեղմիր՝ հայերեն թարգմանությունը տեսնելու համար)"
                    esClassName="text-xs font-semibold text-[#8A6222]"
                  />
                  <button
                    type="button"
                    onClick={() => speakSpanish(current.modelAnswer.es)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E1A2E] hover:underline"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Escuchar modelo</span>
                  </button>
                </div>
                <TranslatableText
                  es={current.modelAnswer.es}
                  hy={current.modelAnswer.hy}
                  esClassName="text-base text-[#241418] leading-relaxed"
                />
              </div>
            )}
          </div>

          {/* Quick Navigator Grid 1-25 */}
          <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-3">
            <TranslatableText
              inline
              es="Navegador rápido de las 25 preguntas"
              hy="25 հարցերի արագ անցում"
              esClassName="text-xs font-semibold text-[#8A6222]"
            />
            <div className="grid grid-cols-5 sm:grid-cols-9 md:grid-cols-13 gap-1.5">
              {CONVERSATION_QUESTIONS.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const hasNote = Boolean(savedAnswers[q.id]?.trim());
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`h-9 rounded-md font-mono text-xs tabular-nums border transition-colors ${
                      isCurrent
                        ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E] font-semibold'
                        : hasNote
                        ? 'bg-[#F7EFE0] text-[#591424] border-[#C49645]'
                        : 'bg-[#FAF6F0] text-[#591424] border-[#E4D6C5] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Teacher Follow-up Questions */}
        <aside className="xl:col-span-4 rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0] p-6 space-y-4">
          <div className="space-y-1">
            <p className="text-xs text-[#D8B46E]">Guía para el profesor</p>
            <TranslatableText
              as="h3"
              es="Preguntas para profundizar el diálogo"
              hy="Ուսուցչի լրացուցիչ հարցեր՝ զրույցը խորացնելու համար"
              darkSurface
              esClassName="font-serif text-xl text-[#FAF6F0]"
            />
          </div>
          <TranslatableText
            es="Utiliza estas repreguntas tras la primera respuesta del estudiante para estimular la argumentación espontánea."
            hy="Օգտագործիր այս ճշգրտող հարցերը ուսանողի առաջին պատասխանից հետո՝ ինքնաբուխ փաստարկումը խթանելու համար։"
            darkSurface
            esClassName="text-xs text-[#F2EAE0]/80 leading-relaxed"
          />

          <div className="divide-y divide-[#6E1A2E]/70 pt-1">
            {TEACHER_FOLLOWUP_QUESTIONS.map((fq, idx) => (
              <div key={idx} className="py-3 flex items-start justify-between gap-2.5">
                <TranslatableText
                  es={fq.es}
                  hy={fq.hy}
                  darkSurface
                  esClassName="text-sm text-[#FAF6F0] font-medium"
                  className="flex-1"
                />
                <button
                  type="button"
                  onClick={() => speakSpanish(fq.es)}
                  title="Escuchar pregunta"
                  className="p-1.5 rounded text-[#D8B46E] hover:bg-[#591424] shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
