import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  RotateCcw,
  SearchCheck,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ERROR_DETECTIVE_CASES,
  LISTEN_COMPLETE_ITEMS,
  MEMORY_PAIRS,
  SENTENCE_BUILDER_ITEMS,
} from './dataGames';
import { TranslatableText } from './TranslatableText';
import { speakSpanish } from './speech';

interface GameCommonProps {
  onComplete: (score: number) => void;
}

/* =========================================================
   JUEGO 5: MEMORY BILINGÜE
========================================================= */
interface MemoryCard {
  uid: string;
  pairId: string;
  text: string;
  lang: 'es' | 'hy';
}

export const GameMemory: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [difficulty, setDifficulty] = useState<6 | 8 | 12>(6);
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const setupDeck = (pairCount: 6 | 8 | 12) => {
    const selected = [...MEMORY_PAIRS]
      .sort(() => Math.random() - 0.5)
      .slice(0, pairCount);
    const deck: MemoryCard[] = selected
      .flatMap((pair) => [
        { uid: `${pair.id}-es`, pairId: pair.id, text: pair.es, lang: 'es' as const },
        { uid: `${pair.id}-hy`, pairId: pair.id, text: pair.hy, lang: 'hy' as const },
      ])
      .sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlippedIds([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
  };

  useEffect(() => {
    setupDeck(difficulty);
  }, [difficulty]);

  const handleFlip = (card: MemoryCard) => {
    if (locked || flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId)) {
      return;
    }

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [firstUid, secondUid] = nextFlipped;
      const first = cards.find((c) => c.uid === firstUid);
      const second = cards.find((c) => c.uid === secondUid);

      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIds([]);
        setLocked(false);
        if (nextMatched.length === difficulty) {
          onComplete(Math.max(50, 100 - Math.max(0, moves + 1 - difficulty) * 3));
        }
      } else {
        window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 850);
      }
    }
  };

  const won = matchedPairs.length === difficulty && cards.length > 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg">
          {([6, 8, 12] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficulty(lvl)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                difficulty === lvl ? 'bg-[#6E1A2E] text-[#FAF6F0]' : 'text-[#591424]'
              }`}
            >
              {lvl === 6 ? 'Fácil (6 pares)' : lvl === 8 ? 'Medio (8 pares)' : 'Experto (12 pares)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#591424] tabular-nums">
          <span>Parejas: {matchedPairs.length}/{difficulty}</span>
          <span>Movimientos: {moves}</span>
          <button
            type="button"
            onClick={() => setupDeck(difficulty)}
            className="inline-flex items-center gap-1 text-[#6E1A2E] underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {won && (
        <div className="rounded-xl border border-[#C49645] bg-[#F7EFE0] p-5 text-center space-y-2">
          <Trophy className="w-8 h-8 mx-auto text-[#A87A30]" />
          <TranslatableText
            es={`¡Excelente memoria! Has encontrado los ${difficulty} pares bilingües en ${moves} movimientos.`}
            hy={`Հիանալի հիշողություն։ Դու գտար բոլոր ${difficulty} երկլեզու զույգերը ${moves} քայլում։`}
            esClassName="font-serif text-lg text-[#3E0D19] text-center"
          />
        </div>
      )}

      <div
        className={`grid gap-3 ${
          difficulty === 12
            ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6'
            : 'grid-cols-3 sm:grid-cols-4'
        }`}
      >
        {cards.map((card) => {
          const isOpen =
            flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId);
          const isMatched = matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className={`min-h-[92px] rounded-xl border p-3 text-center transition-all flex flex-col items-center justify-center ${
                isMatched
                  ? 'bg-[#EEF6F0] border-[#2D6A4F] text-[#1D4B2C]'
                  : isOpen
                  ? 'bg-[#FCF9F4] border-[#C49645] text-[#3E0D19]'
                  : 'bg-[#3E0D19] border-[#591424] text-[#D8B46E] hover:bg-[#591424]'
              }`}
            >
              {isOpen ? (
                <>
                  <span className="text-[10px] font-mono opacity-65 mb-1">
                    {card.lang === 'es' ? 'ES' : 'HY'}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-medium leading-snug ${
                      card.lang === 'hy' ? 'font-armenian' : ''
                    }`}
                  >
                    {card.text}
                  </span>
                </>
              ) : (
                <span className="font-serif text-xl opacity-80">✦</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 6: RECONSTRUYE LA FRASE (DRAG & DROP + CLIC)
========================================================= */
export const GameSentenceBuilder: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<'none' | 'ok' | 'bad'>('none');
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [solvedCount, setSolvedCount] = useState(0);

  const item = SENTENCE_BUILDER_ITEMS[idx];

  const shuffled = useMemo(() => {
    const arr = item.words.map((word, origIdx) => ({ word, origIdx }));
    // Deterministic Fisher-Yates seeded by idx so it stays scrambled cleanly
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + idx * 3 + 1) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [item, idx]);

  const builtSentence = selectedIndices.map((si) => shuffled[si].word).join(' ');

  const addWord = (shuffleIdx: number) => {
    if (selectedIndices.includes(shuffleIdx)) return;
    setSelectedIndices((p) => [...p, shuffleIdx]);
    setChecked('none');
  };

  const removeWord = (posInSelected: number) => {
    setSelectedIndices((p) => p.filter((_, i) => i !== posInSelected));
    setChecked('none');
  };

  const handleCheck = () => {
    if (builtSentence === item.correctSentence) {
      setChecked('ok');
      const nextSolved = Math.max(solvedCount, idx + 1);
      setSolvedCount(nextSolved);
      if (nextSolved === SENTENCE_BUILDER_ITEMS.length) {
        onComplete(100);
      }
    } else {
      setChecked('bad');
    }
  };

  const goTo = (nextIdx: number) => {
    setIdx(nextIdx);
    setSelectedIndices([]);
    setChecked('none');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A6222] font-mono tabular-nums">
        <span>
          Frase {idx + 1} de {SENTENCE_BUILDER_ITEMS.length}
        </span>
        <span>Completadas: {solvedCount}/{SENTENCE_BUILDER_ITEMS.length}</span>
      </div>

      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TranslatableText
            es="Arrastra o haz clic en las palabras para reconstruir la frase exacta del vídeo."
            hy="Քաշիր կամ սեղմիր բառերի վրա՝ տեսանյութի ճշգրիտ նախադասությունը վերականգնելու համար։"
            esClassName="text-sm text-[#591424]"
          />
          <button
            type="button"
            onClick={() => speakSpanish(item.correctSentence, { rate: 0.9 })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4D6C5] text-xs font-medium text-[#6E1A2E] hover:bg-[#F7EFE0] whitespace-nowrap"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Escuchar pista</span>
          </button>
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (draggedIdx !== null) {
              addWord(draggedIdx);
              setDraggedIdx(null);
            }
          }}
          className="min-h-[72px] rounded-xl border-2 border-dashed border-[#C49645] bg-[#FAF6F0] p-4 flex flex-wrap gap-2 items-center"
        >
          {selectedIndices.length === 0 ? (
            <span className="text-xs text-[#8E7A7F]">
              Suelta o pulsa aquí las palabras en el orden correcto...
            </span>
          ) : (
            selectedIndices.map((si, pos) => (
              <button
                key={`${si}-${pos}`}
                type="button"
                onClick={() => removeWord(pos)}
                className="px-3.5 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-medium hover:bg-[#591424]"
              >
                {shuffled[si].word}
              </button>
            ))
          )}
        </div>

        {/* Scrambled Bank */}
        <div className="flex flex-wrap gap-2.5">
          {shuffled.map((entry, si) => {
            const used = selectedIndices.includes(si);
            return (
              <button
                key={si}
                type="button"
                draggable={!used}
                onDragStart={() => setDraggedIdx(si)}
                disabled={used}
                onClick={() => addWord(si)}
                className={`px-3.5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  used
                    ? 'opacity-30 border-[#E4D6C5] bg-[#F2EAE0] text-[#8E7A7F]'
                    : 'border-[#C49645] bg-[#FCF9F4] text-[#3E0D19] hover:bg-[#F7EFE0] cursor-grab active:cursor-grabbing'
                }`}
              >
                {entry.word}
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            disabled={selectedIndices.length !== shuffled.length}
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#591424] disabled:opacity-40"
          >
            Comprobar frase
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedIndices([]);
              setChecked('none');
            }}
            className="px-4 py-2.5 rounded-lg border border-[#E4D6C5] text-xs sm:text-sm text-[#591424] hover:bg-[#F2EAE0]"
          >
            Limpiar
          </button>
          <TranslatableText
            inline
            es="Ver traducción de referencia"
            hy={item.hy}
            esClassName="text-xs text-[#8A6222]"
          />
        </div>

        {checked !== 'none' && (
          <div
            className={`rounded-lg border p-4 space-y-2 ${
              checked === 'ok'
                ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
            }`}
          >
            <p className="text-sm font-semibold">
              {checked === 'ok'
                ? '¡Reconstrucción perfecta!'
                : 'El orden aún no coincide exactamente. Revisa las palabras e inténtalo otra vez.'}
            </p>
            {checked === 'ok' && (
              <>
                <p className="font-armenian text-sm">{item.hy}</p>
                {idx + 1 < SENTENCE_BUILDER_ITEMS.length && (
                  <button
                    type="button"
                    onClick={() => goTo(idx + 1)}
                    className="mt-1 px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
                  >
                    Siguiente frase
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 7: DETECTIVE DE ERRORES
========================================================= */
export const GameErrorDetective: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [foundWrongWord, setFoundWrongWord] = useState(false);
  const [wrongClickMsg, setWrongClickMsg] = useState(false);
  const [chosenFix, setChosenFix] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const cur = ERROR_DETECTIVE_CASES[caseIdx];
  const tokens = cur.wrongSentence.split(' ');

  const handleTokenClick = (rawToken: string) => {
    if (foundWrongWord) return;
    const clean = rawToken.replace(/[.,;:¡!¿?]/g, '');
    if (clean.toLowerCase() === cur.wrongSegment.toLowerCase()) {
      setFoundWrongWord(true);
      setWrongClickMsg(false);
    } else {
      setWrongClickMsg(true);
    }
  };

  const handleSelectFix = (opt: string) => {
    if (chosenFix !== null) return;
    setChosenFix(opt);
    const nextScore =
      opt === cur.correctReplacement ? score + 1 : score;
    setScore(nextScore);
    if (caseIdx === ERROR_DETECTIVE_CASES.length - 1) {
      onComplete(Math.round((nextScore / ERROR_DETECTIVE_CASES.length) * 100));
    }
  };

  const handleNext = () => {
    setCaseIdx((i) => i + 1);
    setFoundWrongWord(false);
    setWrongClickMsg(false);
    setChosenFix(null);
  };

  const handleRestart = () => {
    setCaseIdx(0);
    setFoundWrongWord(false);
    setWrongClickMsg(false);
    setChosenFix(null);
    setScore(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono text-[#8A6222] tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <SearchCheck className="w-4 h-4" />
          <span>Expediente {caseIdx + 1} / {ERROR_DETECTIVE_CASES.length}</span>
        </span>
        <span>Casos resueltos: {score}</span>
      </div>

      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        <TranslatableText
          es={
            !foundWrongWord
              ? 'Paso 1: Haz clic sobre la palabra gramaticalmente incorrecta en la frase.'
              : 'Paso 2: Has detectado el error. Ahora elige la corrección exacta.'
          }
          hy={
            !foundWrongWord
              ? 'Քայլ 1. Սեղմիր նախադասության մեջ քերականորեն սխալ բառի վրա։'
              : 'Քայլ 2. Դու հայտնաբերեցիր սխալը։ Այժմ ընտրիր ճիշտ ուղղումը։'
          }
          esClassName="text-sm font-medium text-[#591424]"
        />

        {/* Interactive Clickable Tokens */}
        <div className="rounded-xl bg-[#FAF6F0] border border-[#E4D6C5] p-5 flex flex-wrap gap-2">
          {tokens.map((tok, i) => {
            const clean = tok.replace(/[.,;:¡!¿?]/g, '');
            const isTarget =
              clean.toLowerCase() === cur.wrongSegment.toLowerCase();
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleTokenClick(tok)}
                className={`px-2.5 py-1.5 rounded-md font-serif text-lg sm:text-xl transition-colors ${
                  foundWrongWord && isTarget
                    ? 'bg-[#87233B] text-[#FAF6F0] line-through'
                    : 'text-[#241418] hover:bg-[#F7EFE0]'
                }`}
              >
                {tok}
              </button>
            );
          })}
        </div>

        {wrongClickMsg && !foundWrongWord && (
          <TranslatableText
            es="Esa palabra es correcta. Examina el verbo o la concordancia gramatical."
            hy="Այդ բառը ճիշտ է։ Ստուգիր բայը կամ քերականական համաձայնեցումը։"
            esClassName="text-xs text-[#6E1A2E]"
          />
        )}

        {foundWrongWord && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2.5">
              {cur.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={chosenFix !== null}
                  onClick={() => handleSelectFix(opt)}
                  className={`px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
                    chosenFix === opt
                      ? opt === cur.correctReplacement
                        ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                        : 'bg-[#87233B] text-white border-[#87233B]'
                      : 'bg-[#FAF6F0] border-[#C49645] text-[#3E0D19] hover:bg-[#F7EFE0]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {chosenFix !== null && (
          <div
            className={`rounded-lg border p-4 space-y-2.5 ${
              chosenFix === cur.correctReplacement
                ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              {chosenFix === cur.correctReplacement ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Caso resuelto!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" />
                  <span>La corrección correcta era «{cur.correctReplacement}».</span>
                </>
              )}
            </div>
            <TranslatableText
              es={`Frase corregida: ${cur.correctedSentence}`}
              hy={cur.hy}
              esClassName="text-sm font-semibold"
            />
            <TranslatableText
              es={cur.explanation.es}
              hy={cur.explanation.hy}
              esClassName="text-sm"
            />

            {caseIdx + 1 < ERROR_DETECTIVE_CASES.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
              >
                Siguiente expediente
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar casos</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 8: ESCUCHA Y COMPLETA
========================================================= */
interface GameListenCompleteProps extends GameCommonProps {
  localVideoUrl: string | null;
}

function normalizeStr(v: string) {
  return v
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const GameListenComplete: React.FC<GameListenCompleteProps> = ({
  onComplete,
  localVideoUrl,
}) => {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [checked, setChecked] = useState<'none' | 'ok' | 'bad'>('none');
  const [correctCount, setCorrectCount] = useState(0);
  const hiddenVideoRef = useRef<HTMLVideoElement | null>(null);

  const item = LISTEN_COMPLETE_ITEMS[idx];

  const playClip = (rate = 1) => {
    if (localVideoUrl && hiddenVideoRef.current) {
      const vid = hiddenVideoRef.current;
      vid.currentTime = item.startSec;
      vid.playbackRate = rate;
      vid.play().catch(() => {
        speakSpanish(item.fullEs, { rate: rate === 1 ? 0.92 : 0.72 });
      });
    } else {
      speakSpanish(item.fullEs, { rate: rate === 1 ? 0.92 : 0.72 });
    }
  };

  const handleVideoTime = () => {
    const vid = hiddenVideoRef.current;
    if (vid && vid.currentTime >= item.endSec) {
      vid.pause();
    }
  };

  const handleCheck = () => {
    const ok = item.accepted.map(normalizeStr).includes(normalizeStr(input));
    setChecked(ok ? 'ok' : 'bad');
    if (ok) {
      const next = Math.max(correctCount, idx + 1);
      setCorrectCount(next);
      if (next === LISTEN_COMPLETE_ITEMS.length) {
        onComplete(100);
      }
    }
  };

  const goNext = () => {
    const nextIdx = (idx + 1) % LISTEN_COMPLETE_ITEMS.length;
    setIdx(nextIdx);
    setInput('');
    setShowHint(false);
    setChecked('none');
  };

  return (
    <div className="space-y-5">
      {localVideoUrl && (
        <video
          ref={hiddenVideoRef}
          src={localVideoUrl}
          onTimeUpdate={handleVideoTime}
          className="hidden"
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A6222]">
        <span className="font-mono tabular-nums">
          Fragmento {idx + 1} de {LISTEN_COMPLETE_ITEMS.length} · Completados: {correctCount}
        </span>
        <span>
          Fuente de audio:{' '}
          {localVideoUrl
            ? 'Vídeo MP4 local cargado'
            : 'Voz sintetizada en español (carga tu MP4 en Vídeo para usar el audio original)'}
        </span>
      </div>

      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => playClip(1)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
          >
            <Volume2 className="w-4 h-4" />
            <span>Reproducir fragmento</span>
          </button>
          <button
            type="button"
            onClick={() => playClip(0.75)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C49645] text-[#591424] text-sm font-medium hover:bg-[#F7EFE0]"
          >
            <Volume2 className="w-4 h-4" />
            <span>Escuchar despacio (0.75x)</span>
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#E4D6C5] text-xs font-medium text-[#6B5459] hover:bg-[#F2EAE0]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showHint ? 'Ocultar pista' : 'Pedir pista'}</span>
          </button>
        </div>

        <div className="rounded-xl bg-[#FAF6F0] border border-[#E4D6C5] p-5 text-base sm:text-lg text-[#241418] leading-relaxed">
          <span>{item.before}</span>
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setChecked('none');
            }}
            placeholder="escribe aquí..."
            className="mx-1.5 px-3 py-1 w-52 rounded-md border border-[#C49645] bg-[#FCF9F4] text-[#3E0D19] font-semibold text-base"
          />
          <span>{item.after}</span>
        </div>

        {showHint && (
          <TranslatableText
            es={`Pista: ${item.hint.es}`}
            hy={item.hint.hy}
            esClassName="text-xs sm:text-sm text-[#591424] bg-[#F7EFE0] rounded-lg px-3.5 py-2"
          />
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!input.trim()}
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-lg bg-[#3E0D19] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424] disabled:opacity-40"
          >
            Comprobar
          </button>
          <TranslatableText
            inline
            es="Ver traducción de la frase completa"
            hy={item.hy}
            esClassName="text-xs text-[#8A6222]"
          />
        </div>

        {checked !== 'none' && (
          <div
            className={`rounded-lg border p-4 space-y-2 ${
              checked === 'ok'
                ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
            }`}
          >
            <p className="text-sm font-semibold">
              {checked === 'ok'
                ? `¡Exacto! «${item.fullEs}»`
                : `No coincide todavía. Escucha el fragmento otra vez o revisa la pista.`}
            </p>
            {checked === 'ok' && (
              <>
                <p className="font-armenian text-sm">{item.hy}</p>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
                >
                  Siguiente fragmento
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
