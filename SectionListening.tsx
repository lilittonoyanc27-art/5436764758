import React, { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Eye, RotateCcw, Volume2, XCircle } from 'lucide-react';
import {
  LISTENING_FILL_BLANKS,
  LISTENING_MULTIPLE_CHOICE,
  LISTENING_OPEN_QUESTIONS,
  LISTENING_SEQUENCE_TASKS,
  LISTENING_TRUE_FALSE,
  SUMMARY_CHECKLIST,
} from './dataListening';
import { TranslatableText } from './TranslatableText';
import { speakSpanish } from './speech';
import { AppProgress } from './types';

interface SectionListeningProps {
  scores: AppProgress['listeningScores'];
  onUpdateScores: (patch: Partial<AppProgress['listeningScores']>) => void;
}

type ListeningTab = 'tf' | 'mc' | 'fill' | 'seq' | 'open' | 'summary';

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const SectionListening: React.FC<SectionListeningProps> = ({
  scores,
  onUpdateScores,
}) => {
  const [activeTab, setActiveTab] = useState<ListeningTab>('tf');

  // 1. True/False
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [tfChecked, setTfChecked] = useState(false);

  // 2. Multiple Choice
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({});
  const [mcChecked, setMcChecked] = useState(false);

  // 3. Fill in the blanks
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [fillChecked, setFillChecked] = useState(false);
  const [fillHints, setFillHints] = useState<Record<string, boolean>>({});

  // 4. Sequence ordering
  const [seqOrders, setSeqOrders] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    LISTENING_SEQUENCE_TASKS.forEach((task) => {
      initial[task.id] = task.items.map((item) => item.id);
    });
    return initial;
  });
  const [seqChecked, setSeqChecked] = useState<Record<string, boolean>>({});

  // 5. Open questions
  const [openTexts, setOpenTexts] = useState<Record<string, string>>({});
  const [openRevealed, setOpenRevealed] = useState<Record<string, boolean>>({});

  // 6. Summary
  const [summaryText, setSummaryText] = useState('');
  const [summaryEvaluated, setSummaryEvaluated] = useState(false);

  const checkTF = () => {
    setTfChecked(true);
    const correct = LISTENING_TRUE_FALSE.filter(
      (q) => tfAnswers[q.id] === q.answer
    ).length;
    onUpdateScores({ tfCorrect: Math.max(scores.tfCorrect, correct) });
  };

  const checkMC = () => {
    setMcChecked(true);
    const correct = LISTENING_MULTIPLE_CHOICE.filter(
      (q) => mcAnswers[q.id] === q.correctIndex
    ).length;
    onUpdateScores({ mcCorrect: Math.max(scores.mcCorrect, correct) });
  };

  const isFillItemCorrect = (id: string) => {
    const item = LISTENING_FILL_BLANKS.find((f) => f.id === id);
    if (!item) return false;
    const raw = fillAnswers[id] ?? '';
    const norm = normalizeText(raw);
    const validList = (item.accepted ?? [item.answer]).map(normalizeText);
    return validList.includes(norm);
  };

  const checkFill = () => {
    setFillChecked(true);
    const correct = LISTENING_FILL_BLANKS.filter((f) =>
      isFillItemCorrect(f.id)
    ).length;
    onUpdateScores({ fillCorrect: Math.max(scores.fillCorrect, correct) });
  };

  const moveSeqItem = (taskId: string, index: number, delta: -1 | 1) => {
    setSeqOrders((prev) => {
      const list = [...(prev[taskId] ?? [])];
      const target = index + delta;
      if (target < 0 || target >= list.length) return prev;
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, [taskId]: list };
    });
  };

  const checkSequenceTask = (taskId: string) => {
    const nextChecked = { ...seqChecked, [taskId]: true };
    setSeqChecked(nextChecked);
    const correctTotal = LISTENING_SEQUENCE_TASKS.filter((task) => {
      if (!nextChecked[task.id]) return false;
      const cur = seqOrders[task.id] ?? [];
      return cur.every((val, i) => val === task.correctOrder[i]);
    }).length;
    onUpdateScores({ seqCorrect: Math.max(scores.seqCorrect, correctTotal) });
  };

  const handleRevealOpen = (id: string) => {
    const next = { ...openRevealed, [id]: !openRevealed[id] };
    setOpenRevealed(next);
    const count = Object.values(next).filter(Boolean).length;
    onUpdateScores({ openCompleted: Math.max(scores.openCompleted, count) });
  };

  const summaryWords = summaryText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const matchedSummaryItems = SUMMARY_CHECKLIST.filter((c) =>
    normalizeText(summaryText).includes(normalizeText(c.keyword))
  );

  const handleEvaluateSummary = () => {
    setSummaryEvaluated(true);
    if (summaryWords >= 25) {
      onUpdateScores({ summaryCompleted: true });
    }
  };

  const tabs: { id: ListeningTab; label: string; count: string }[] = [
    { id: 'tf', label: 'Verdadero o falso', count: `${scores.tfCorrect}/10` },
    { id: 'mc', label: 'Opción múltiple', count: `${scores.mcCorrect}/10` },
    { id: 'fill', label: 'Completar huecos', count: `${scores.fillCorrect}/10` },
    { id: 'seq', label: 'Secuencia', count: `${scores.seqCorrect}/5` },
    { id: 'open', label: 'Preguntas abiertas', count: `${scores.openCompleted}/5` },
    { id: 'summary', label: 'Resumen', count: scores.summaryCompleted ? 'Hecho' : '0/1' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1.5 border-b border-[#E4D6C5] pb-5">
        <div className="text-xs text-[#8A6222] flex items-center gap-2">
          <span>6 tipos de actividades</span>
          <span aria-hidden="true">·</span>
          <span>41 ejercicios guiados</span>
        </div>
        <TranslatableText
          as="h2"
          es="Comprensión auditiva"
          hy="Լսողական ընկալում"
          esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
        />
        <TranslatableText
          es="Comprueba tu comprensión detallada del vídeo mediante actividades graduadas. Pulsa cualquier enunciado o explicación para ver su traducción al armenio."
          hy="Ստուգիր տեսանյութի մանրամասն ընկալումը բազմազան առաջադրանքների միջոցով։ Սեղմիր ցանկացած հարցի կամ բացատրության վրա՝ հայերեն թարգմանությունը տեսնելու համար։"
          esClassName="text-sm text-[#6B5459]"
        />
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F2EAE0] rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-[#6E1A2E] text-[#FAF6F0]'
                : 'text-[#591424] hover:bg-[#FCF9F4]/60'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                activeTab === tab.id ? 'text-[#E7CB91]' : 'text-[#8A6222]'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* 1. Verdadero o Falso */}
      {activeTab === 'tf' && (
        <div className="space-y-4">
          {LISTENING_TRUE_FALSE.map((item, idx) => {
            const chosen = tfAnswers[item.id];
            const isCorrect = tfChecked && chosen === item.answer;
            const isWrong = tfChecked && chosen !== undefined && chosen !== item.answer;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="font-mono text-xs text-[#8A6222] pt-1 tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}.
                    </span>
                    <TranslatableText
                      es={item.statement.es}
                      hy={item.statement.hy}
                      esClassName="text-sm sm:text-base text-[#241418] font-medium"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => speakSpanish(item.statement.es)}
                    className="p-2 rounded-lg border border-[#E4D6C5] text-[#6E1A2E] hover:bg-[#F7EFE0] shrink-0"
                    title="Escuchar enunciado"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5 pl-7">
                  {[
                    { val: true, label: 'Verdadero' },
                    { val: false, label: 'Falso' },
                  ].map((opt) => (
                    <button
                      key={String(opt.val)}
                      type="button"
                      onClick={() => {
                        setTfAnswers((p) => ({ ...p, [item.id]: opt.val }));
                        if (tfChecked) setTfChecked(false);
                      }}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                        chosen === opt.val
                          ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                          : 'border-[#E4D6C5] bg-[#FAF6F0] text-[#3E0D19] hover:bg-[#F2EAE0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {tfChecked && (
                  <div
                    className={`ml-7 rounded-lg p-3.5 border text-sm ${
                      isCorrect
                        ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                        : isWrong
                        ? 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
                        : 'bg-[#F7EFE0] border-[#E4D6C5] text-[#591424]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold mb-1 text-xs">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correcto</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>
                            Respuesta correcta: {item.answer ? 'Verdadero' : 'Falso'}
                          </span>
                        </>
                      )}
                    </div>
                    <TranslatableText
                      es={item.explanation.es}
                      hy={item.explanation.hy}
                      esClassName="text-sm leading-relaxed"
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={checkTF}
                className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
              >
                Comprobar respuestas
              </button>
              <button
                type="button"
                onClick={() => {
                  setTfAnswers({});
                  setTfChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#591424] hover:bg-[#F2EAE0]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reintentar</span>
              </button>
            </div>
            {tfChecked && (
              <p className="font-mono text-sm font-semibold text-[#3E0D19] tabular-nums">
                Resultado:{' '}
                {LISTENING_TRUE_FALSE.filter((q) => tfAnswers[q.id] === q.answer).length} / 10
              </p>
            )}
          </div>
        </div>
      )}

      {/* 2. Multiple Choice */}
      {activeTab === 'mc' && (
        <div className="space-y-4">
          {LISTENING_MULTIPLE_CHOICE.map((item, idx) => {
            const chosen = mcAnswers[item.id];
            const isCorrect = mcChecked && chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="font-mono text-xs text-[#8A6222] pt-1 tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}.
                    </span>
                    <TranslatableText
                      es={item.question.es}
                      hy={item.question.hy}
                      esClassName="text-sm sm:text-base font-medium text-[#241418]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => speakSpanish(item.question.es)}
                    className="p-2 rounded-lg border border-[#E4D6C5] text-[#6E1A2E] hover:bg-[#F7EFE0] shrink-0"
                    title="Escuchar pregunta"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-7">
                  {item.options.map((opt, oi) => {
                    const selected = chosen === oi;
                    return (
                      <div
                        key={oi}
                        onClick={() => {
                          setMcAnswers((p) => ({ ...p, [item.id]: oi }));
                          if (mcChecked) setMcChecked(false);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setMcAnswers((p) => ({ ...p, [item.id]: oi }));
                          }
                        }}
                        className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                            : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#241418] hover:bg-[#F2EAE0]'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="font-mono text-xs opacity-75 pt-0.5">
                            {String.fromCharCode(65 + oi)}.
                          </span>
                          <TranslatableText
                            es={opt.es}
                            hy={opt.hy}
                            darkSurface={selected}
                            esClassName="text-sm leading-snug"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {mcChecked && (
                  <div
                    className={`sm:ml-7 rounded-lg p-3.5 border text-sm ${
                      isCorrect
                        ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                        : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold mb-1 text-xs">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correcto</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>
                            Opción correcta: {String.fromCharCode(65 + item.correctIndex)}
                          </span>
                        </>
                      )}
                    </div>
                    <TranslatableText
                      es={item.explanation.es}
                      hy={item.explanation.hy}
                      esClassName="text-sm"
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={checkMC}
                className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
              >
                Comprobar respuestas
              </button>
              <button
                type="button"
                onClick={() => {
                  setMcAnswers({});
                  setMcChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#591424] hover:bg-[#F2EAE0]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reintentar</span>
              </button>
            </div>
            {mcChecked && (
              <p className="font-mono text-sm font-semibold text-[#3E0D19] tabular-nums">
                Resultado:{' '}
                {
                  LISTENING_MULTIPLE_CHOICE.filter(
                    (q) => mcAnswers[q.id] === q.correctIndex
                  ).length
                }{' '}
                / 10
              </p>
            )}
          </div>
        </div>
      )}

      {/* 3. Fill in the blanks */}
      {activeTab === 'fill' && (
        <div className="space-y-4">
          {LISTENING_FILL_BLANKS.map((item, idx) => {
            const correct = fillChecked && isFillItemCorrect(item.id);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 text-sm sm:text-base text-[#241418] leading-relaxed">
                    <span className="font-mono text-xs text-[#8A6222] mr-2 tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}.
                    </span>
                    <span>{item.before}</span>
                    <input
                      type="text"
                      value={fillAnswers[item.id] ?? ''}
                      onChange={(e) => {
                        setFillAnswers((p) => ({ ...p, [item.id]: e.target.value }));
                        if (fillChecked) setFillChecked(false);
                      }}
                      placeholder="..."
                      className="mx-1.5 px-3 py-1 w-40 rounded-md border border-[#C49645] bg-[#FAF6F0] text-[#3E0D19] font-medium text-sm"
                    />
                    <span>{item.after}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => speakSpanish(item.fullEs, { rate: 0.9 })}
                    className="p-2 rounded-lg border border-[#E4D6C5] text-[#6E1A2E] hover:bg-[#F7EFE0] shrink-0"
                    title="Escuchar frase completa (voz sintetizada)"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setFillHints((p) => ({ ...p, [item.id]: !p[item.id] }))
                    }
                    className="text-[#8A6222] hover:text-[#591424] underline underline-offset-2"
                  >
                    {fillHints[item.id] ? 'Ocultar pista' : 'Ver pista'}
                  </button>
                  <TranslatableText
                    inline
                    es="Ver traducción de la frase"
                    hy={item.fullHy}
                    esClassName="text-xs text-[#6B5459]"
                  />
                </div>

                {fillHints[item.id] && (
                  <TranslatableText
                    es={`Pista: ${item.hint.es}`}
                    hy={item.hint.hy}
                    esClassName="text-xs text-[#591424] bg-[#F7EFE0] px-3 py-2 rounded-md"
                  />
                )}

                {fillChecked && (
                  <div
                    className={`rounded-lg p-3.5 border text-sm ${
                      correct
                        ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                        : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
                    }`}
                  >
                    <p className="font-semibold text-xs mb-1">
                      {correct
                        ? 'Correcto'
                        : `Respuesta esperada: «${item.answer}»`}
                    </p>
                    <TranslatableText
                      es={item.explanation.es}
                      hy={item.explanation.hy}
                      esClassName="text-sm"
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={checkFill}
                className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
              >
                Comprobar respuestas
              </button>
              <button
                type="button"
                onClick={() => {
                  setFillAnswers({});
                  setFillChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#591424]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reintentar</span>
              </button>
            </div>
            {fillChecked && (
              <p className="font-mono text-sm font-semibold text-[#3E0D19] tabular-nums">
                Resultado:{' '}
                {LISTENING_FILL_BLANKS.filter((f) => isFillItemCorrect(f.id)).length} / 10
              </p>
            )}
          </div>
        </div>
      )}

      {/* 4. Sequence ordering */}
      {activeTab === 'seq' && (
        <div className="space-y-5">
          {LISTENING_SEQUENCE_TASKS.map((task) => {
            const currentOrder = seqOrders[task.id] ?? [];
            const isChecked = Boolean(seqChecked[task.id]);
            const isAllRight =
              isChecked &&
              currentOrder.every((id, i) => id === task.correctOrder[i]);

            return (
              <div
                key={task.id}
                className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-4"
              >
                <TranslatableText
                  as="h3"
                  es={task.title.es}
                  hy={task.title.hy}
                  esClassName="font-serif text-lg font-semibold text-[#3E0D19]"
                />

                <div className="space-y-2">
                  {currentOrder.map((itemId, index) => {
                    const obj = task.items.find((i) => i.id === itemId);
                    if (!obj) return null;
                    const rightPos = isChecked && task.correctOrder[index] === itemId;

                    return (
                      <div
                        key={itemId}
                        className={`flex items-center gap-3 p-3 rounded-lg border ${
                          isChecked
                            ? rightPos
                              ? 'border-[#BBD8C3] bg-[#EEF6F0]'
                              : 'border-[#E7B8C1] bg-[#FDF1F2]'
                            : 'border-[#E4D6C5] bg-[#FAF6F0]'
                        }`}
                      >
                        <span className="font-mono text-xs text-[#8A6222] w-6 tabular-nums">
                          {index + 1}.
                        </span>
                        <div className="flex-1">
                          <TranslatableText
                            es={obj.es}
                            hy={obj.hy}
                            esClassName="text-sm text-[#241418]"
                          />
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moveSeqItem(task.id, index, -1)}
                            aria-label="Subir"
                            className="p-1.5 rounded border border-[#E4D6C5] bg-[#FCF9F4] text-[#591424] disabled:opacity-35 hover:bg-[#F2EAE0]"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={index === currentOrder.length - 1}
                            onClick={() => moveSeqItem(task.id, index, 1)}
                            aria-label="Bajar"
                            className="p-1.5 rounded border border-[#E4D6C5] bg-[#FCF9F4] text-[#591424] disabled:opacity-35 hover:bg-[#F2EAE0]"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => checkSequenceTask(task.id)}
                    className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424]"
                  >
                    Comprobar orden
                  </button>
                  {isChecked && (
                    <span
                      className={`text-xs font-semibold ${
                        isAllRight ? 'text-[#1D4B2C]' : 'text-[#6E1A2E]'
                      }`}
                    >
                      {isAllRight
                        ? 'Orden exacto'
                        : 'Revisa el orden y vuelve a intentarlo'}
                    </span>
                  )}
                </div>

                {isChecked && (
                  <div className="rounded-lg border border-[#E4D6C5] bg-[#F7EFE0]/75 p-3.5">
                    <TranslatableText
                      es={task.explanation.es}
                      hy={task.explanation.hy}
                      esClassName="text-sm text-[#3E0D19]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Open Questions */}
      {activeTab === 'open' && (
        <div className="space-y-4">
          {LISTENING_OPEN_QUESTIONS.map((item, idx) => {
            const revealed = Boolean(openRevealed[item.id]);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#8A6222] pt-1 tabular-nums">
                    {(idx + 1).toString().padStart(2, '0')}.
                  </span>
                  <TranslatableText
                    es={item.question.es}
                    hy={item.question.hy}
                    esClassName="text-base font-medium text-[#3E0D19]"
                  />
                </div>

                <textarea
                  rows={3}
                  value={openTexts[item.id] ?? ''}
                  onChange={(e) =>
                    setOpenTexts((p) => ({ ...p, [item.id]: e.target.value }))
                  }
                  placeholder="Escribe aquí tu respuesta en español antes de ver el modelo..."
                  className="w-full rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-3.5 text-sm text-[#241418] placeholder:text-[#8E7A7F]"
                />

                <button
                  type="button"
                  onClick={() => handleRevealOpen(item.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C49645] text-[#591424] text-xs font-semibold hover:bg-[#F7EFE0]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {revealed ? 'Ocultar respuesta modelo' : 'Ver respuesta modelo'}
                  </span>
                </button>

                {revealed && (
                  <div className="rounded-lg border border-[#E4D6C5] bg-[#F7EFE0]/70 p-4 space-y-3">
                    <TranslatableText
                      es={item.modelAnswer.es}
                      hy={item.modelAnswer.hy}
                      esClassName="text-sm text-[#241418] leading-relaxed"
                    />
                    <div className="pt-2 border-t border-[#E4D6C5] space-y-1">
                      <p className="text-xs font-semibold text-[#8A6222]">
                        Ideas clave para verificar:
                      </p>
                      {item.keyIdeas.map((k, ki) => (
                        <TranslatableText
                          key={ki}
                          es={`• ${k.es}`}
                          hy={k.hy}
                          esClassName="text-xs text-[#591424]"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 6. Video Summary */}
      {activeTab === 'summary' && (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
          <div className="space-y-1.5">
            <TranslatableText
              as="h3"
              es="Redacta un breve resumen del vídeo (60–120 palabras)"
              hy="Գրիր տեսանյութի համառոտ վերապատմում (60–120 բառ)"
              esClassName="font-serif text-xl text-[#3E0D19]"
            />
            <TranslatableText
              es="Sintetiza la tesis principal, los contrastes entre ruido y trabajo profundo, la gestión energética y los consejos finales con tus propias palabras."
              hy="Քո բառերով ամփոփիր հիմնական թեզը, աղմուկի և խոր աշխատանքի հակադրությունը, էներգիայի կառավարումը և վերջնական խորհուրդները։"
              esClassName="text-sm text-[#6B5459]"
            />
          </div>

          <textarea
            rows={6}
            value={summaryText}
            onChange={(e) => {
              setSummaryText(e.target.value);
              setSummaryEvaluated(false);
            }}
            placeholder="Ejemplo de inicio: El vídeo analiza por qué algunas personas disfrutan estando a solas..."
            className="w-full rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-4 text-sm text-[#241418] leading-relaxed placeholder:text-[#8E7A7F]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#8A6222] tabular-nums">
              Palabras escritas: {summaryWords}
            </span>
            <button
              type="button"
              onClick={handleEvaluateSummary}
              className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
            >
              Revisar cobertura de ideas
            </button>
          </div>

          <div className="pt-4 border-t border-[#E4D6C5] space-y-2.5">
            <TranslatableText
              inline
              es="Lista de puntos clave del resumen"
              hy="Վերապատմման առանցքային կետերի ցանկ"
              esClassName="text-xs font-semibold text-[#8A6222]"
            />
            {SUMMARY_CHECKLIST.map((item) => {
              const present = matchedSummaryItems.some((m) => m.id === item.id);
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-sm ${
                    summaryEvaluated && present
                      ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                      : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#422B30]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      present ? 'text-[#2D6A4F]' : 'text-[#CDBBA5]'
                    }`}
                  />
                  <TranslatableText es={item.label.es} hy={item.label.hy} />
                </div>
              );
            })}
          </div>

          {summaryEvaluated && (
            <div className="rounded-lg border border-[#C49645] bg-[#F7EFE0] p-4">
              <TranslatableText
                es={
                  summaryWords < 25
                    ? 'Tu resumen es todavía muy breve. Intenta desarrollar al menos 40–60 palabras conectando las ideas principales.'
                    : `Buen trabajo de síntesis (${summaryWords} palabras, ${matchedSummaryItems.length}/${SUMMARY_CHECKLIST.length} ejes clave detectados). Coméntalo ahora en voz alta con el profesor.`
                }
                hy={
                  summaryWords < 25
                    ? 'Քո ամփոփումը դեռ շատ կարճ է։ Փորձիր զարգացնել առնվազն 40–60 բառ՝ կապելով հիմնական գաղափարները։'
                    : `Լավ ամփոփում է (${summaryWords} բառ, հայտնաբերված է ${matchedSummaryItems.length}/${SUMMARY_CHECKLIST.length} առանցքային կետ)։ Այժմ բարձրաձայն քննարկիր ուսուցչի հետ։`
                }
                esClassName="text-sm text-[#3E0D19]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
