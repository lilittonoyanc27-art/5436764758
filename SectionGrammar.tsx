import React, { useState } from 'react';
import { CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { GRAMMAR_TOPICS } from './dataGrammar';
import { TranslatableText } from './TranslatableText';
import { speakSpanish } from './speech';

interface SectionGrammarProps {
  completedExerciseIds: string[];
  onCompleteExercise: (id: string) => void;
}

function norm(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const SectionGrammar: React.FC<SectionGrammarProps> = ({
  completedExerciseIds,
  onCompleteExercise,
}) => {
  const [activeTopicId, setActiveTopicId] = useState(GRAMMAR_TOPICS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const topic =
    GRAMMAR_TOPICS.find((t) => t.id === activeTopicId) ?? GRAMMAR_TOPICS[0];

  const isCorrect = (exId: string, correctAnswer: string, accepted?: string[]) => {
    const val = answers[exId] ?? '';
    const valid = (accepted ?? [correctAnswer]).map(norm);
    return valid.includes(norm(val));
  };

  const handleCheck = (exId: string, correctAnswer: string, accepted?: string[]) => {
    setChecked((prev) => ({ ...prev, [exId]: true }));
    if (isCorrect(exId, correctAnswer, accepted)) {
      onCompleteExercise(exId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1.5 border-b border-[#E4D6C5] pb-5">
        <div className="text-xs text-[#8A6222] flex items-center gap-2 tabular-nums">
          <span>10 temas extraídos del vídeo</span>
          <span aria-hidden="true">·</span>
          <span>
            Ejercicios superados: {completedExerciseIds.length} / 50
          </span>
        </div>
        <TranslatableText
          as="h2"
          es="Gramática contextual B1–B2"
          hy="Համատեքստային քերականություն B1–B2"
          esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
        />
        <TranslatableText
          es="Estudia únicamente las estructuras reales que aparecen en el vídeo. Cada explicación, ejemplo y corrección incluye traducción al armenio al hacer clic."
          hy="Ուսումնասիրիր միայն տեսանյութում հանդիպող իրական քերականական կառուցվածքները։ Յուրաքանչյուր բացատրություն, օրինակ և ուղղում ունի հայերեն թարգմանություն մեկ սեղմումով։"
          esClassName="text-sm text-[#6B5459]"
        />
      </div>

      {/* Topic Selector + Active Topic Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Index */}
        <div className="lg:col-span-4 rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] divide-y divide-[#E4D6C5]/75 overflow-hidden">
          {GRAMMAR_TOPICS.map((t) => {
            const doneCount = t.exercises.filter((e) =>
              completedExerciseIds.includes(e.id)
            ).length;
            const active = t.id === topic.id;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTopicId(t.id)}
                className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-[#3E0D19] text-[#FAF6F0]'
                    : 'hover:bg-[#FAF6F0] text-[#241418]'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                      active ? 'text-[#D8B46E]' : 'text-[#8A6222]'
                    }`}
                  >
                    {t.number.toString().padStart(2, '0')}.
                  </span>
                  <span className="text-sm font-medium leading-snug">
                    {t.title.es}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs tabular-nums shrink-0 pt-0.5 ${
                    active ? 'text-[#E7CB91]' : 'text-[#8E7A7F]'
                  }`}
                >
                  {doneCount}/5
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Grammar Lesson */}
        <div className="lg:col-span-8 space-y-6">
          {/* Core Theory Card */}
          <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 sm:p-7 space-y-5">
            <div className="space-y-2">
              <div className="text-xs text-[#8A6222]">
                Tema {topic.number} de 10
              </div>
              <TranslatableText
                as="h3"
                es={topic.title.es}
                hy={topic.title.hy}
                esClassName="font-serif text-xl sm:text-2xl font-semibold text-[#3E0D19]"
              />
            </div>

            {/* Formula Box */}
            <div className="rounded-lg bg-[#3E0D19] text-[#FAF6F0] px-4 py-3.5">
              <p className="text-[11px] text-[#D8B46E] mb-1">Fórmula gramatical</p>
              <p className="font-mono text-xs sm:text-sm leading-relaxed text-[#FAF6F0]">
                {topic.formula}
              </p>
            </div>

            {/* Explanation */}
            <TranslatableText
              es={topic.explanation.es}
              hy={topic.explanation.hy}
              esClassName="text-sm sm:text-[0.98rem] text-[#241418] leading-relaxed"
            />

            {/* Video Examples */}
            <div className="pt-4 border-t border-[#E4D6C5] space-y-3">
              <TranslatableText
                inline
                es="Ejemplos del vídeo"
                hy="Օրինակներ տեսանյութից"
                esClassName="text-xs font-semibold text-[#6E1A2E]"
              />
              {topic.videoExamples.map((ex, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-lg bg-[#F7EFE0]/70 border border-[#E4D6C5] p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => speakSpanish(ex.es)}
                    className="p-1.5 rounded text-[#6E1A2E] hover:bg-[#E4D6C5]/50 shrink-0"
                    title="Escuchar ejemplo"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <TranslatableText
                    es={ex.es}
                    hy={ex.hy}
                    esClassName="text-sm sm:text-base font-medium text-[#3E0D19]"
                    className="flex-1"
                  />
                </div>
              ))}
            </div>

            {/* Extra Examples */}
            <div className="pt-4 border-t border-[#E4D6C5] space-y-2.5">
              <TranslatableText
                inline
                es="Ejemplos adicionales"
                hy="Լրացուցիչ օրինակներ"
                esClassName="text-xs font-semibold text-[#8A6222]"
              />
              {topic.extraExamples.map((ex, i) => (
                <div key={i} className="flex items-start gap-2">
                  <button
                    type="button"
                    onClick={() => speakSpanish(ex.es)}
                    className="mt-0.5 p-1 text-[#8A6222] hover:text-[#6E1A2E] shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <TranslatableText
                    es={ex.es}
                    hy={ex.hy}
                    esClassName="text-sm text-[#241418]"
                    className="flex-1"
                  />
                </div>
              ))}
            </div>

            {/* Common Mistakes */}
            <div className="pt-4 border-t border-[#E4D6C5] space-y-3">
              <TranslatableText
                inline
                es="Errores típicos que conviene evitar"
                hy="Տիպիկ սխալներ, որոնցից արժե խուսափել"
                esClassName="text-xs font-semibold text-[#6E1A2E]"
              />
              {topic.mistakes.map((m, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-4 space-y-2"
                >
                  <p className="text-sm text-[#87233B] line-through">
                    Incorrecto: {m.wrong}
                  </p>
                  <p className="text-sm font-semibold text-[#1D4B2C]">
                    Correcto: {m.right}
                  </p>
                  <TranslatableText
                    es={m.explanation.es}
                    hy={m.explanation.hy}
                    esClassName="text-xs sm:text-sm text-[#422B30]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 5 Interactive Exercises */}
          <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <TranslatableText
                as="h3"
                es="Práctica guiada (5 ejercicios)"
                hy="Գործնական վարժություններ (5 առաջադրանք)"
                esClassName="font-serif text-xl text-[#3E0D19]"
              />
              <span className="font-mono text-xs text-[#8A6222] tabular-nums">
                {topic.exercises.filter((e) => completedExerciseIds.includes(e.id)).length} / 5
              </span>
            </div>

            <div className="space-y-5 divide-y divide-[#E4D6C5]/75">
              {topic.exercises.map((ex, idx) => {
                const isChecked = Boolean(checked[ex.id]);
                const right = isChecked && isCorrect(ex.id, ex.correctAnswer, ex.acceptedAnswers);

                return (
                  <div key={ex.id} className={idx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}>
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#8A6222] pt-1 tabular-nums">
                        {idx + 1}.
                      </span>
                      <TranslatableText
                        es={ex.prompt.es}
                        hy={ex.prompt.hy}
                        esClassName="text-sm sm:text-base text-[#241418] font-medium"
                      />
                    </div>

                    {ex.type === 'choice' && ex.options ? (
                      <div className="flex flex-wrap gap-2 pl-5">
                        {ex.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setAnswers((p) => ({ ...p, [ex.id]: opt }));
                              setChecked((p) => ({ ...p, [ex.id]: false }));
                            }}
                            className={`px-3.5 py-2 rounded-lg text-sm border transition-colors ${
                              answers[ex.id] === opt
                                ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                                : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#241418] hover:bg-[#F2EAE0]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="pl-5">
                        <input
                          type="text"
                          value={answers[ex.id] ?? ''}
                          onChange={(e) => {
                            setAnswers((p) => ({ ...p, [ex.id]: e.target.value }));
                            setChecked((p) => ({ ...p, [ex.id]: false }));
                          }}
                          placeholder="Escribe tu respuesta..."
                          className="px-3.5 py-2 rounded-lg border border-[#C49645] bg-[#FAF6F0] text-sm text-[#3E0D19] w-full max-w-xs"
                        />
                      </div>
                    )}

                    <div className="pl-5">
                      <button
                        type="button"
                        disabled={!answers[ex.id]?.trim()}
                        onClick={() =>
                          handleCheck(ex.id, ex.correctAnswer, ex.acceptedAnswers)
                        }
                        className="px-4 py-2 rounded-lg bg-[#3E0D19] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424] disabled:opacity-40 transition-colors"
                      >
                        Comprobar
                      </button>
                    </div>

                    {isChecked && (
                      <div
                        className={`ml-5 rounded-lg p-3.5 border text-sm ${
                          right
                            ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                            : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold text-xs mb-1">
                          {right ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>¡Correcto!</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>Respuesta correcta: «{ex.correctAnswer}»</span>
                            </>
                          )}
                        </div>
                        <TranslatableText
                          es={ex.explanation.es}
                          hy={ex.explanation.hy}
                          esClassName="text-sm"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
