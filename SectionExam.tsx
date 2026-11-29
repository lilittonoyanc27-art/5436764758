import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  Award,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { FINAL_EXAM_QUESTIONS } from './dataExam';
import { ExamAttempt, ExamCategory, ExamQuestion } from './types';
import { TranslatableText } from './TranslatableText';

interface SectionExamProps {
  onRecordAttempt: (attempt: ExamAttempt) => void;
  lastAttempt?: ExamAttempt;
}

function norm(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:¡!¿?]/g, '')
    .replace(/\s+/g, ' ');
}

const B1_B2_CONNECTORS = [
  'en mi opinion',
  'desde mi punto de vista',
  'sin embargo',
  'por un lado',
  'por otro lado',
  'a pesar de',
  'no es que',
  'no porque',
  'sino porque',
  'en lugar de',
  'cuanto mas',
  'cuanto menos',
  'cuantas menos',
  'me hace sentir',
  'establecer limites',
  'de hecho',
  'la verdad es que',
  'estoy de acuerdo',
  'no creo que',
  'aunque',
  'mientras que',
  'porque',
];

const TOPIC_VOCAB = [
  'soledad',
  'inteligencia',
  'personalidad',
  'concentracion',
  'concentrar',
  'energia',
  'energetica',
  'foco',
  'silencio',
  'ruido',
  'descanso',
  'descansos',
  'limites',
  'retos',
  'amigos',
  'relaciones',
  'trabajo profundo',
  'charla',
  'superficial',
  'distracciones',
  'introspectiva',
  'equilibrio',
  'creatividad',
];

interface EvaluatedItem {
  question: ExamQuestion;
  passed: boolean;
  userDisplay: string;
  expectedDisplay: string;
  rubricNoteEs?: string;
  rubricNoteHy?: string;
}

function evaluateEssay(q: ExamQuestion, text: string): {
  passed: boolean;
  noteEs: string;
  noteHy: string;
} {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const normalized = norm(text);
  const minW = q.minWords ?? 25;

  const connectorsUsed = B1_B2_CONNECTORS.filter((c) => normalized.includes(c));
  const vocabUsed = TOPIC_VOCAB.filter((v) => normalized.includes(v));
  const hasPunctuation = /[.,;:]/.test(text);

  let score = 0;
  if (words.length >= minW) score += 2;
  else if (words.length >= 15) score += 1;
  if (connectorsUsed.length >= 1) score += 1;
  if (vocabUsed.length >= 2) score += 1;
  if (hasPunctuation) score += 1;

  const passed = score >= 4;
  if (passed) {
    return {
      passed: true,
      noteEs: `Evaluación lingüística superada (${words.length} palabras, ${connectorsUsed.length} conector(es) B1–B2 y ${vocabUsed.length} términos temáticos). Se valora tu expresión en español, sin juzgar tu opinión personal.`,
      noteHy: `Լեզվական գնահատումը հաջողված է (${words.length} բառ, ${connectorsUsed.length} B1–B2 կապակցիչ և ${vocabUsed.length} թեմատիկ բառ)։ Գնահատվել է քո իսպաներեն արտահայտման որակը, ոչ թե անձնական կարծիքը։`,
    };
  }
  return {
    passed: false,
    noteEs: `Necesita mayor desarrollo lingüístico (${words.length}/${minW} palabras mínimas, conectores detectados: ${connectorsUsed.length}, vocabulario temático: ${vocabUsed.length}). Añade conectores («sin embargo», «en mi opinión», «en lugar de») y desarrolla más tu argumento.`,
    noteHy: `Պահանջվում է ավելի լիարժեք լեզվական զարգացում (${words.length}/${minW} նվազագույն բառ, կապակցիչներ՝ ${connectorsUsed.length}, թեմատիկ բառեր՝ ${vocabUsed.length})։ Ավելացրու կապակցիչներ և զարգացրու փաստարկը։`,
  };
}

const CATEGORY_LABELS: Record<ExamCategory, { es: string; hy: string }> = {
  vocabulario: { es: 'Vocabulario', hy: 'Բառապաշար' },
  gramatica: { es: 'Gramática B1–B2', hy: 'Քերականություն B1–B2' },
  comprension: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
  traduccion_hy_es: { es: 'Traducción HY → ES', hy: 'Թարգմանություն HY → ES' },
  traduccion_es_hy: { es: 'Traducción ES → HY', hy: 'Թարգմանություն ES → HY' },
  construccion: { es: 'Construcción de frases', hy: 'Նախադասությունների կառուցում' },
  opinion: { es: 'Expresión escrita y argumentación', hy: 'Գրավոր խոսք և փաստարկում' },
};

export const SectionExam: React.FC<SectionExamProps> = ({
  onRecordAttempt,
  lastAttempt,
}) => {
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [choiceAnswers, setChoiceAnswers] = useState<Record<number, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<number, string>>({});
  const [orderAnswers, setOrderAnswers] = useState<Record<number, string[]>>({});
  const [results, setResults] = useState<EvaluatedItem[]>([]);
  const [report, setReport] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted]);

  const startNewExam = () => {
    setStarted(true);
    setSubmitted(false);
    setElapsedSeconds(0);
    setChoiceAnswers({});
    setTextAnswers({});
    setOrderAnswers({});
    setResults([]);
    setReport(null);
  };

  const toggleOrderWord = (qId: number, word: string, fromChosen: boolean) => {
    setOrderAnswers((prev) => {
      const current = prev[qId] ?? [];
      if (fromChosen) {
        const idx = current.lastIndexOf(word);
        if (idx === -1) return prev;
        const copy = [...current];
        copy.splice(idx, 1);
        return { ...prev, [qId]: copy };
      }
      return { ...prev, [qId]: [...current, word] };
    });
  };

  const handleSubmitExam = () => {
    const evaluated: EvaluatedItem[] = FINAL_EXAM_QUESTIONS.map((q) => {
      if (q.type === 'choice' && q.options && q.correctIndex !== undefined) {
        const chosen = choiceAnswers[q.id];
        const passed = chosen === q.correctIndex;
        return {
          question: q,
          passed,
          userDisplay:
            chosen !== undefined ? q.options[chosen].es : 'Sin responder',
          expectedDisplay: q.options[q.correctIndex].es,
        };
      }

      if (q.type === 'input') {
        const raw = textAnswers[q.id] ?? '';
        const accepted = (q.acceptedAnswers ?? []).map(norm);
        const passed = accepted.includes(norm(raw));
        return {
          question: q,
          passed,
          userDisplay: raw.trim() || 'Sin responder',
          expectedDisplay: q.correctDisplay ?? q.acceptedAnswers?.[0] ?? '',
        };
      }

      if (q.type === 'order') {
        const built = (orderAnswers[q.id] ?? []).join(' ');
        const passed = norm(built) === norm(q.expectedSentence ?? '');
        return {
          question: q,
          passed,
          userDisplay: built || 'Sin responder',
          expectedDisplay: q.expectedSentence ?? '',
        };
      }

      // Essay
      const raw = textAnswers[q.id] ?? '';
      const evalRes = evaluateEssay(q, raw);
      return {
        question: q,
        passed: evalRes.passed,
        userDisplay: raw.trim() || 'Sin responder',
        expectedDisplay:
          'Respuesta bien argumentada en español (≥ 25 palabras, conectores y léxico B1–B2).',
        rubricNoteEs: evalRes.noteEs,
        rubricNoteHy: evalRes.noteHy,
      };
    });

    const correctCount = evaluated.filter((e) => e.passed).length;
    const total = FINAL_EXAM_QUESTIONS.length;
    const errorCount = total - correctCount;
    const percent = Math.round((correctCount / total) * 100);
    const grade10 = Number(((correctCount / total) * 10).toFixed(1));

    // Strengths & Topics to Review by Category
    const byCat: Record<ExamCategory, { ok: number; total: number }> = {
      vocabulario: { ok: 0, total: 0 },
      gramatica: { ok: 0, total: 0 },
      comprension: { ok: 0, total: 0 },
      traduccion_hy_es: { ok: 0, total: 0 },
      traduccion_es_hy: { ok: 0, total: 0 },
      construccion: { ok: 0, total: 0 },
      opinion: { ok: 0, total: 0 },
    };

    evaluated.forEach((item) => {
      const c = item.question.category;
      byCat[c].total += 1;
      if (item.passed) byCat[c].ok += 1;
    });

    const strengths: string[] = [];
    const toReview: string[] = [];

    (Object.keys(byCat) as ExamCategory[]).forEach((cat) => {
      const { ok, total: t } = byCat[cat];
      if (t === 0) return;
      const ratio = ok / t;
      if (ratio >= 0.75) strengths.push(CATEGORY_LABELS[cat].es);
      else toReview.push(CATEGORY_LABELS[cat].es);
    });

    const attempt: ExamAttempt = {
      dateIso: new Date().toISOString(),
      grade10,
      percent,
      correctCount,
      errorCount,
      elapsedSeconds,
      strengths,
      toReview,
    };

    setResults(evaluated);
    setReport(attempt);
    setSubmitted(true);
    onRecordAttempt(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m} min ${sec.toString().padStart(2, '0')} s`;
  };

  const answeredCount = FINAL_EXAM_QUESTIONS.filter((q) => {
    if (q.type === 'choice') return choiceAnswers[q.id] !== undefined;
    if (q.type === 'order') return (orderAnswers[q.id]?.length ?? 0) > 0;
    return Boolean(textAnswers[q.id]?.trim());
  }).length;

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-7 sm:p-10 space-y-6">
          <div className="space-y-2">
            <div className="text-xs text-[#8A6222] flex flex-wrap items-center gap-2">
              <span>30 tareas integrales</span>
              <span aria-hidden="true">·</span>
              <span>Nivel B1–B2</span>
              <span aria-hidden="true">·</span>
              <span>Evaluación detallada sobre 10</span>
            </div>
            <TranslatableText
              as="h2"
              es="Examen final de la unidad"
              hy="Թեմայի ամփոփիչ քննություն"
              esClassName="font-serif text-3xl text-[#3E0D19]"
            />
            <TranslatableText
              es="Este examen evalúa las siete competencias trabajadas: vocabulario, gramática, comprensión del vídeo, traducción en ambas direcciones, construcción de frases y expresión escrita de tu propia opinión."
              hy="Այս քննությունը գնահատում է ուսումնասիրված յոթ հմտությունները՝ բառապաշար, քերականություն, տեսանյութի ընկալում, երկկողմանի թարգմանություն, նախադասությունների կառուցում և սեփական կարծիքի գրավոր արտահայտում։"
              esClassName="text-sm sm:text-base text-[#422B30] leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E4D6C5] text-sm text-[#422B30]">
            <div>01–05 · Vocabulario del vídeo</div>
            <div>06–12 · Gramática contextual</div>
            <div>13–17 · Comprensión del vídeo</div>
            <div>18–21 · Traducción armenio → español</div>
            <div>22–25 · Traducción español → armenio</div>
            <div>26–28 · Construcción de frases</div>
            <div className="sm:col-span-2">
              29–30 · Expresión escrita (evaluada por lengua, gramática y argumentación, nunca por coincidir con el autor)
            </div>
          </div>

          {lastAttempt && (
            <div className="rounded-lg bg-[#F7EFE0] border border-[#E4D6C5] p-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-[#591424]">Último resultado registrado:</span>
              <span className="font-mono font-semibold text-[#3E0D19] tabular-nums">
                {lastAttempt.grade10} / 10 ({lastAttempt.percent}%)
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={startNewExam}
            className="px-6 py-3 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424] transition-colors"
          >
            Comenzar examen final (30 preguntas)
          </button>
        </div>
      </div>
    );
  }

  if (submitted && report) {
    const errorsOnly = results.filter((r) => !r.passed);
    return (
      <div className="space-y-8">
        {/* Final Grade Dashboard */}
        <div className="rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#6E1A2E] pb-5">
            <div className="space-y-1">
              <p className="text-xs text-[#D8B46E]">Informe del examen final</p>
              <TranslatableText
                as="h2"
                es="Resultados y diagnóstico lingüístico"
                hy="Արդյունքներ և լեզվական վերլուծություն"
                darkSurface
                esClassName="font-serif text-2xl sm:text-3xl text-[#FAF6F0]"
              />
            </div>

            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C49645] text-[#290810] text-sm font-semibold hover:bg-[#D8B46E] self-start whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repetir examen</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-lg bg-[#290810]/70 border border-[#D8B46E]/25 p-4">
              <p className="text-xs text-[#E7CB91]">Nota final</p>
              <p className="font-mono text-3xl font-semibold text-[#FAF6F0] tabular-nums mt-1">
                {report.grade10} <span className="text-base text-[#D8B46E]">/ 10</span>
              </p>
            </div>
            <div className="rounded-lg bg-[#290810]/70 border border-[#D8B46E]/25 p-4">
              <p className="text-xs text-[#E7CB91]">Aciertos</p>
              <p className="font-mono text-3xl font-semibold text-[#FAF6F0] tabular-nums mt-1">
                {report.percent}%
              </p>
              <p className="text-xs text-[#F2EAE0]/70 tabular-nums">
                {report.correctCount} / 30 correctas
              </p>
            </div>
            <div className="rounded-lg bg-[#290810]/70 border border-[#D8B46E]/25 p-4">
              <p className="text-xs text-[#E7CB91]">Errores</p>
              <p className="font-mono text-3xl font-semibold text-[#FAF6F0] tabular-nums mt-1">
                {report.errorCount}
              </p>
            </div>
            <div className="rounded-lg bg-[#290810]/70 border border-[#D8B46E]/25 p-4">
              <p className="text-xs text-[#E7CB91]">Tiempo empleado</p>
              <p className="font-mono text-xl font-semibold text-[#FAF6F0] tabular-nums mt-2">
                {formatTime(report.elapsedSeconds)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-lg bg-[#290810]/60 border border-[#D8B46E]/25 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#D8B46E] text-xs font-semibold">
                <Award className="w-4 h-4" />
                <span>Puntos fuertes del estudiante</span>
              </div>
              {report.strengths.length > 0 ? (
                <ul className="text-sm text-[#FAF6F0] space-y-1">
                  {report.strengths.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#F2EAE0]/80">
                  Sigue practicando las secciones de Vocabulario y Gramática para consolidar tu base.
                </p>
              )}
            </div>

            <div className="rounded-lg bg-[#290810]/60 border border-[#D8B46E]/25 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#D8B46E] text-xs font-semibold">
                <AlertCircle className="w-4 h-4" />
                <span>Temas recomendados para repasar</span>
              </div>
              {report.toReview.length > 0 ? (
                <ul className="text-sm text-[#FAF6F0] space-y-1">
                  {report.toReview.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#FAF6F0]">
                  ¡Dominio sobresaliente en todas las áreas evaluadas!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <TranslatableText
            as="h3"
            es={
              errorsOnly.length > 0
                ? `Revisión detallada de errores (${errorsOnly.length}) y respuestas completas`
                : 'Revisión completa de tus 30 respuestas'
            }
            hy="Սխալների և բոլոր պատասխանների մանրամասն վերլուծություն"
            esClassName="font-serif text-2xl text-[#3E0D19]"
          />

          {results.map((item) => (
            <div
              key={item.question.id}
              className={`rounded-xl border p-5 space-y-3 ${
                item.passed
                  ? 'border-[#BBD8C3] bg-[#FCF9F4]'
                  : 'border-[#E7B8C1] bg-[#FDF7F8]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#8A6222] tabular-nums">
                  #{item.question.id} · {item.question.categoryLabel.es}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    item.passed ? 'text-[#1D4B2C]' : 'text-[#6E1A2E]'
                  }`}
                >
                  {item.passed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correcta</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>Para repasar</span>
                    </>
                  )}
                </span>
              </div>

              <TranslatableText
                es={item.question.prompt.es}
                hy={item.question.prompt.hy}
                esClassName="text-sm sm:text-base font-medium text-[#241418]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-3">
                  <p className="text-xs text-[#8E7A7F] mb-1">Tu respuesta:</p>
                  <p className="text-[#241418]">{item.userDisplay}</p>
                </div>
                <div className="rounded-lg bg-[#F7EFE0]/70 border border-[#E4D6C5] p-3">
                  <p className="text-xs text-[#8A6222] mb-1">Referencia:</p>
                  <p className="text-[#3E0D19] font-medium">{item.expectedDisplay}</p>
                </div>
              </div>

              {item.rubricNoteEs && item.rubricNoteHy && (
                <TranslatableText
                  es={item.rubricNoteEs}
                  hy={item.rubricNoteHy}
                  esClassName="text-xs sm:text-sm text-[#591424]"
                />
              )}

              <TranslatableText
                es={item.question.explanation.es}
                hy={item.question.explanation.hy}
                esClassName="text-xs sm:text-sm text-[#422B30]"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Exam Sticky Progress Bar */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-serif text-lg text-[#FAF6F0]">Examen final · 30 tareas</p>
          <p className="text-xs text-[#E7CB91] tabular-nums">
            Respondidas: {answeredCount} / 30
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-1.5 font-mono text-sm text-[#E7CB91] tabular-nums">
            <Clock className="w-4 h-4" />
            <span>{formatTime(elapsedSeconds)}</span>
          </div>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="px-4 py-2 rounded-lg bg-[#C49645] text-[#290810] text-xs sm:text-sm font-semibold hover:bg-[#D8B46E] whitespace-nowrap"
          >
            Entregar examen
          </button>
        </div>
      </div>

      {/* All 30 Questions */}
      <div className="space-y-5">
        {FINAL_EXAM_QUESTIONS.map((q) => {
          const chosenWords = orderAnswers[q.id] ?? [];
          const remainingWords = (() => {
            const pool = [...(q.scrambledWords ?? [])];
            chosenWords.forEach((w) => {
              const i = pool.indexOf(w);
              if (i !== -1) pool.splice(i, 1);
            });
            return pool;
          })();

          return (
            <div
              key={q.id}
              className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#8A6222]">
                <span className="font-mono font-semibold tabular-nums">
                  Tarea {q.id.toString().padStart(2, '0')} / 30
                </span>
                <TranslatableText
                  inline
                  es={q.categoryLabel.es}
                  hy={q.categoryLabel.hy}
                  esClassName="text-xs text-[#8A6222]"
                />
              </div>

              <TranslatableText
                es={q.prompt.es}
                hy={q.prompt.hy}
                esClassName="text-base font-medium text-[#241418] leading-relaxed"
              />

              {q.context && (
                <TranslatableText
                  es={q.context.es}
                  hy={q.context.hy}
                  esClassName="text-xs text-[#6B5459] italic"
                />
              )}

              {q.type === 'choice' && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const selected = choiceAnswers[q.id] === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setChoiceAnswers((p) => ({ ...p, [q.id]: idx }))
                        }
                        className={`text-left rounded-lg border p-3.5 text-sm transition-colors ${
                          selected
                            ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                            : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#241418] hover:bg-[#F2EAE0]'
                        }`}
                      >
                        <span className="font-mono text-xs mr-2 opacity-75">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span
                          className={
                            q.category === 'traduccion_es_hy' ? 'font-armenian' : ''
                          }
                        >
                          {opt.es}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'input' && (
                <input
                  type="text"
                  value={textAnswers[q.id] ?? ''}
                  onChange={(e) =>
                    setTextAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                  }
                  placeholder="Escribe tu traducción en español..."
                  className="w-full max-w-lg rounded-lg border border-[#C49645] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#241418]"
                />
              )}

              {q.type === 'order' && (
                <div className="space-y-3">
                  <div className="min-h-[52px] rounded-lg border border-[#C49645] bg-[#FAF6F0] p-3 flex flex-wrap gap-2 items-center">
                    {chosenWords.length === 0 ? (
                      <span className="text-xs text-[#8E7A7F]">
                        Pulsa las palabras de abajo en orden para construir la frase...
                      </span>
                    ) : (
                      chosenWords.map((word, wi) => (
                        <button
                          key={`${word}-${wi}`}
                          type="button"
                          onClick={() => toggleOrderWord(q.id, word, true)}
                          className="px-3 py-1.5 rounded-md bg-[#6E1A2E] text-[#FAF6F0] text-sm hover:bg-[#591424]"
                        >
                          {word}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {remainingWords.map((word, wi) => (
                      <button
                        key={`${word}-${wi}`}
                        type="button"
                        onClick={() => toggleOrderWord(q.id, word, false)}
                        className="px-3 py-1.5 rounded-md border border-[#E4D6C5] bg-[#FCF9F4] text-[#3E0D19] text-sm hover:bg-[#F7EFE0]"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'essay' && (
                <div className="space-y-2">
                  <textarea
                    rows={4}
                    value={textAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      setTextAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    placeholder="Redacta aquí tu respuesta argumentada en español (mínimo 25 palabras)..."
                    className="w-full rounded-lg border border-[#C49645] bg-[#FAF6F0] p-3.5 text-sm text-[#241418] leading-relaxed"
                  />
                  <p className="font-mono text-xs text-[#8A6222] tabular-nums">
                    Palabras:{' '}
                    {(textAnswers[q.id] ?? '')
                      .trim()
                      .split(/\s+/)
                      .filter(Boolean).length}{' '}
                    / {q.minWords ?? 25} mín.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={handleSubmitExam}
          className="px-6 py-3 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424] transition-colors"
        >
          Finalizar y corregir las 30 preguntas
        </button>
      </div>
    </div>
  );
};
