import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  DoorOpen,
  Lock,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  Split,
  Timer,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import {
  DEBATE_WHEEL_TOPICS,
  FOCUS_WORDS,
  MAZE_ROOMS,
  MILLIONAIRE_QUESTIONS,
} from './dataGames';
import { TranslatableText } from './TranslatableText';
import { speakSpanish } from './speech';

interface GameCommonProps {
  onComplete: (score: number) => void;
}

/* =========================================================
   JUEGO 1: EL LABERINTO DE LA MENTE
========================================================= */
export const GameMaze: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [roomIndex, setRoomIndex] = useState(0);
  const [unlockedRooms, setUnlockedRooms] = useState<number[]>([0]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [mistakes, setMistakes] = useState(0);
  const [escaped, setEscaped] = useState(false);

  const room = MAZE_ROOMS[roomIndex];

  const handleChoose = (optIdx: number) => {
    if (feedback === 'correct') return;
    setSelectedOpt(optIdx);
    if (optIdx === room.correctIndex) {
      setFeedback('correct');
      if (roomIndex + 1 < MAZE_ROOMS.length) {
        setUnlockedRooms((prev) =>
          prev.includes(roomIndex + 1) ? prev : [...prev, roomIndex + 1]
        );
      }
    } else {
      setFeedback('wrong');
      setMistakes((m) => m + 1);
    }
  };

  const handleAdvance = () => {
    if (roomIndex + 1 < MAZE_ROOMS.length) {
      setRoomIndex(roomIndex + 1);
      setSelectedOpt(null);
      setFeedback('none');
    } else {
      const score = Math.max(40, 100 - mistakes * 10);
      setEscaped(true);
      onComplete(score);
    }
  };

  const handleRestart = () => {
    setRoomIndex(0);
    setUnlockedRooms([0]);
    setSelectedOpt(null);
    setFeedback('none');
    setMistakes(0);
    setEscaped(false);
  };

  return (
    <div className="space-y-6">
      {/* Visual Chamber Map */}
      <div className="rounded-xl bg-[#290810] border border-[#6E1A2E] p-5 text-[#FAF6F0]">
        <div className="flex items-center justify-between text-xs text-[#D8B46E] mb-4">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>Plano del laberinto intelectual</span>
          </span>
          <span className="font-mono tabular-nums">
            Errores: {mistakes}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {MAZE_ROOMS.map((r, idx) => {
            const isUnlocked = unlockedRooms.includes(idx);
            const isCurrent = !escaped && idx === roomIndex;
            const isCleared = escaped || idx < roomIndex || (idx === roomIndex && feedback === 'correct');
            return (
              <button
                key={r.id}
                type="button"
                disabled={!isUnlocked || escaped}
                onClick={() => {
                  setRoomIndex(idx);
                  setSelectedOpt(null);
                  setFeedback('none');
                }}
                className={`rounded-lg border p-3 text-center transition-colors ${
                  isCurrent
                    ? 'bg-[#C49645] text-[#290810] border-[#D8B46E] font-semibold'
                    : isCleared
                    ? 'bg-[#591424] text-[#FAF6F0] border-[#A87A30]'
                    : 'bg-[#3E0D19]/60 text-[#F2EAE0]/45 border-[#591424]'
                }`}
              >
                <div className="flex justify-center mb-1">
                  {isCleared ? (
                    <DoorOpen className="w-4 h-4" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>
                <span className="font-mono text-xs tabular-nums">Sala {idx + 1}</span>
              </button>
            );
          })}

          <div
            className={`rounded-lg border p-3 text-center ${
              escaped
                ? 'bg-[#C49645] text-[#290810] border-[#D8B46E] font-semibold'
                : 'bg-[#3E0D19]/40 text-[#F2EAE0]/40 border-[#591424]'
            }`}
          >
            <div className="flex justify-center mb-1">
              <Trophy className="w-4 h-4" />
            </div>
            <span className="font-mono text-xs">Salida</span>
          </div>
        </div>
      </div>

      {escaped ? (
        <div className="rounded-xl border border-[#C49645] bg-[#FCF9F4] p-8 text-center space-y-4">
          <Trophy className="w-10 h-10 mx-auto text-[#A87A30]" />
          <TranslatableText
            as="h3"
            es="¡Has superado el laberinto de la mente!"
            hy="Դու հաջողությամբ անցար մտքի լաբիրինթոսը։"
            esClassName="font-serif text-2xl text-[#3E0D19] text-center"
          />
          <p className="font-mono text-sm text-[#6E1A2E] tabular-nums">
            Puntuación obtenida: {Math.max(40, 100 - mistakes * 10)} / 100
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Volver a recorrer el laberinto</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
          <div className="space-y-1">
            <TranslatableText
              as="h3"
              es={room.name.es}
              hy={room.name.hy}
              esClassName="font-serif text-xl sm:text-2xl text-[#3E0D19]"
            />
            <TranslatableText
              es={room.clue.es}
              hy={room.clue.hy}
              esClassName="text-xs sm:text-sm text-[#8A6222]"
            />
          </div>

          <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4">
            <TranslatableText
              es={room.challenge.es}
              hy={room.challenge.hy}
              esClassName="text-base sm:text-lg font-medium text-[#241418]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {room.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChoose(idx)}
                className={`rounded-lg border p-3.5 text-left transition-colors ${
                  selectedOpt === idx
                    ? idx === room.correctIndex
                      ? 'bg-[#EEF6F0] border-[#2D6A4F] text-[#1D4B2C] font-semibold'
                      : 'bg-[#FDF1F2] border-[#87233B] text-[#6E1A2E]'
                    : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#241418] hover:bg-[#F2EAE0]'
                }`}
              >
                <span className="font-mono text-xs mr-2 text-[#8A6222]">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{opt.es}</span>
              </button>
            ))}
          </div>

          {feedback !== 'none' && (
            <div
              className={`rounded-lg border p-4 space-y-3 ${
                feedback === 'correct'
                  ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                  : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                {feedback === 'correct' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>¡Puerta desbloqueada!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>La cerradura sigue cerrada. Inténtalo de nuevo.</span>
                  </>
                )}
              </div>
              <TranslatableText
                es={room.explanation.es}
                hy={room.explanation.hy}
                esClassName="text-sm"
              />
              {feedback === 'correct' && (
                <button
                  type="button"
                  onClick={handleAdvance}
                  className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424]"
                >
                  {roomIndex + 1 < MAZE_ROOMS.length
                    ? 'Cruzar a la siguiente sala'
                    : 'Abrir la puerta de salida'}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* =========================================================
   JUEGO 2: EL DESAFÍO DE LA CONCENTRACIÓN
========================================================= */
export const GameConcentration: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [level, setLevel] = useState(1);
  const [boardWords, setBoardWords] = useState<typeof FOCUS_WORDS>([]);
  const [lastNote, setLastNote] = useState<{ es: string; hy: string; ok: boolean } | null>(null);

  const pickBoard = (curLevel: number) => {
    const count = curLevel === 1 ? 6 : curLevel === 2 ? 8 : 9;
    const videoPool = [...FOCUS_WORDS.filter((w) => w.fromVideo)].sort(
      () => Math.random() - 0.5
    );
    const distractorPool = [...FOCUS_WORDS.filter((w) => !w.fromVideo)].sort(
      () => Math.random() - 0.5
    );
    const numVideo = Math.max(2, Math.floor(count / 2));
    const chosen = [
      ...videoPool.slice(0, numVideo),
      ...distractorPool.slice(0, count - numVideo),
    ].sort(() => Math.random() - 0.5);
    setBoardWords(chosen);
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    const nextLvl = timeLeft > 30 ? 1 : timeLeft > 15 ? 2 : 3;
    setLevel(nextLvl);

    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPhase('done');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const intervalMs = level === 1 ? 4500 : level === 2 ? 3600 : 2800;
    const id = window.setInterval(() => {
      pickBoard(level);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [phase, level]);

  useEffect(() => {
    if (phase === 'done') {
      onComplete(Math.max(0, score));
    }
  }, [phase, score, onComplete]);

  const startGame = () => {
    setScore(0);
    setStreak(0);
    setHits(0);
    setMisses(0);
    setTimeLeft(45);
    setLevel(1);
    setLastNote(null);
    pickBoard(1);
    setPhase('playing');
  };

  const handleWordClick = (word: (typeof FOCUS_WORDS)[number]) => {
    if (phase !== 'playing') return;
    if (word.fromVideo) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setHits((h) => h + 1);
      setScore((s) => s + 10 + Math.min(nextStreak * 2, 10));
      setLastNote({
        es: `¡Exacto! «${word.es}» pertenece al vídeo.`,
        hy: `Ճիշտ է։ «${word.es}» (${word.hy}) բառը տեսանյութից է։`,
        ok: true,
      });
    } else {
      setStreak(0);
      setMisses((m) => m + 1);
      setScore((s) => Math.max(0, s - 5));
      setLastNote({
        es: `Distractor: «${word.es}» no aparece en el vídeo.`,
        hy: `Շեղող բառ. «${word.es}» (${word.hy}) չկա տեսանյութում։`,
        ok: false,
      });
    }
    pickBoard(level);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-[#290810] text-[#FAF6F0] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <TranslatableText
            es="Selecciona únicamente los términos relacionados con el vídeo e ignora los distractores."
            hy="Ընտրիր միայն տեսանյութի հետ կապված բառերը և անտեսիր շեղող տարրերը։"
            darkSurface
            esClassName="text-sm text-[#FAF6F0]"
          />
          <p className="text-xs text-[#E7CB91] mt-1 tabular-nums">
            Nivel {level} de 3 · Velocidad creciente
          </p>
        </div>
        <div className="flex items-center gap-5 font-mono tabular-nums">
          <div className="text-center">
            <p className="text-[11px] text-[#E7CB91]">Tiempo</p>
            <p className="text-xl font-semibold">{timeLeft}s</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-[#E7CB91]">Puntos</p>
            <p className="text-xl font-semibold">{score}</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-[#E7CB91]">Racha</p>
            <p className="text-xl font-semibold">×{streak}</p>
          </div>
        </div>
      </div>

      {phase === 'ready' && (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-10 text-center space-y-4">
          <TranslatableText
            es="Tienes 45 segundos. Cada 15 segundos aumenta la velocidad y aparecen más distractores."
            hy="Ունես 45 վայրկյան։ Ամեն 15 վայրկյանը մեկ արագությունը մեծանում է, և ավելի շատ շեղող բառեր են հայտնվում։"
            esClassName="text-base text-[#3E0D19] text-center"
          />
          <button
            type="button"
            onClick={startGame}
            className="px-6 py-3 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
          >
            Comenzar desafío
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {boardWords.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => handleWordClick(w)}
                className="min-h-[78px] rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] hover:bg-[#F7EFE0] hover:border-[#C49645] p-4 text-center font-serif text-base sm:text-lg text-[#3E0D19] transition-all active:scale-[0.98]"
              >
                {w.es}
              </button>
            ))}
          </div>

          {lastNote && (
            <div
              className={`rounded-lg border px-4 py-3 text-sm ${
                lastNote.ok
                  ? 'bg-[#EEF6F0] border-[#BBD8C3] text-[#1D4B2C]'
                  : 'bg-[#FDF1F2] border-[#E7B8C1] text-[#6E1A2E]'
              }`}
            >
              <TranslatableText es={lastNote.es} hy={lastNote.hy} />
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="rounded-xl border border-[#C49645] bg-[#FCF9F4] p-8 text-center space-y-4">
          <Trophy className="w-10 h-10 mx-auto text-[#A87A30]" />
          <TranslatableText
            as="h3"
            es="¡Tiempo completado!"
            hy="Ժամանակն ավարտվեց։"
            esClassName="font-serif text-2xl text-[#3E0D19] text-center"
          />
          <p className="font-mono text-sm text-[#591424] tabular-nums">
            Puntuación final: {score} pts · Aciertos: {hits} · Distractores pulsados: {misses}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jugar otra ronda</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   JUEGO 3: ¿QUIÉN QUIERE SER MILLONARIO? (15 NIVELES)
========================================================= */
export const GameMillionaire: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [status, setStatus] = useState<'playing' | 'correct' | 'lost' | 'won'>('playing');
  const [selected, setSelected] = useState<number | null>(null);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [used5050, setUsed5050] = useState(false);
  const [usedFriend, setUsedFriend] = useState(false);
  const [usedAudience, setUsedAudience] = useState(false);
  const [friendMessage, setFriendMessage] = useState<{ es: string; hy: string } | null>(null);
  const [audiencePoll, setAudiencePoll] = useState<number[] | null>(null);

  const q = MILLIONAIRE_QUESTIONS[levelIdx];

  const resetGame = () => {
    setLevelIdx(0);
    setStatus('playing');
    setSelected(null);
    setEliminated([]);
    setUsed5050(false);
    setUsedFriend(false);
    setUsedAudience(false);
    setFriendMessage(null);
    setAudiencePoll(null);
  };

  const handle5050 = () => {
    if (used5050 || status !== 'playing') return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
    const toRemove = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminated(toRemove);
    setUsed5050(true);
  };

  const handleFriend = () => {
    if (usedFriend || status !== 'playing') return;
    setFriendMessage(q.friendHint);
    setUsedFriend(true);
  };

  const handleAudience = () => {
    if (usedAudience || status !== 'playing') return;
    const poll = [0, 0, 0, 0];
    const correctVote = 54 + Math.floor(Math.random() * 18);
    poll[q.correctIndex] = correctVote;
    let remaining = 100 - correctVote;
    const others = [0, 1, 2, 3].filter(
      (i) => i !== q.correctIndex && !eliminated.includes(i)
    );
    others.forEach((idx, i) => {
      if (i === others.length - 1) {
        poll[idx] = remaining;
      } else {
        const v = Math.floor(Math.random() * (remaining + 1));
        poll[idx] = v;
        remaining -= v;
      }
    });
    setAudiencePoll(poll);
    setUsedAudience(true);
  };

  const handleAnswer = (optIdx: number) => {
    if (status !== 'playing' || eliminated.includes(optIdx)) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      if (levelIdx === MILLIONAIRE_QUESTIONS.length - 1) {
        setStatus('won');
        onComplete(100);
      } else {
        setStatus('correct');
      }
    } else {
      setStatus('lost');
      onComplete(Math.round((levelIdx / MILLIONAIRE_QUESTIONS.length) * 100));
    }
  };

  const handleNextLevel = () => {
    setLevelIdx((i) => i + 1);
    setStatus('playing');
    setSelected(null);
    setEliminated([]);
    setFriendMessage(null);
    setAudiencePoll(null);
  };

  const safePrize =
    levelIdx >= 10 ? '32.000 €' : levelIdx >= 5 ? '1.000 €' : '0 €';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Studio Stage */}
      <div className="lg:col-span-8 rounded-xl bg-gradient-to-b from-[#290810] via-[#3E0D19] to-[#290810] border border-[#C49645]/40 text-[#FAF6F0] p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6E1A2E] pb-4">
          <div>
            <p className="text-xs text-[#D8B46E]">Plató virtual · Pregunta {q.level} de 15</p>
            <p className="font-mono text-2xl font-semibold text-[#E7CB91] tabular-nums">
              {q.prize}
            </p>
          </div>

          {/* 3 Lifelines */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={used5050 || status !== 'playing'}
              onClick={handle5050}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8B46E]/50 text-xs font-semibold hover:bg-[#591424] disabled:opacity-35 whitespace-nowrap"
            >
              <Split className="w-3.5 h-3.5 text-[#D8B46E]" />
              <span>50:50</span>
            </button>
            <button
              type="button"
              disabled={usedFriend || status !== 'playing'}
              onClick={handleFriend}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8B46E]/50 text-xs font-semibold hover:bg-[#591424] disabled:opacity-35 whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D8B46E]" />
              <span>Llamada a un amigo</span>
            </button>
            <button
              type="button"
              disabled={usedAudience || status !== 'playing'}
              onClick={handleAudience}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8B46E]/50 text-xs font-semibold hover:bg-[#591424] disabled:opacity-35 whitespace-nowrap"
            >
              <Users className="w-3.5 h-3.5 text-[#D8B46E]" />
              <span>Ayuda del público</span>
            </button>
          </div>
        </div>

        {/* Question Frame */}
        <div className="rounded-xl bg-[#290810]/85 border border-[#D8B46E]/40 p-5">
          <TranslatableText
            es={q.question.es}
            hy={q.question.hy}
            darkSurface
            esClassName="font-serif text-xl sm:text-2xl text-[#FAF6F0] leading-snug"
          />
        </div>

        {/* Lifeline Outputs */}
        {friendMessage && (
          <div className="rounded-lg bg-[#591424] border border-[#D8B46E]/40 p-4 text-sm">
            <p className="text-xs font-semibold text-[#D8B46E] mb-1">
              Llamada a un amigo:
            </p>
            <TranslatableText es={friendMessage.es} hy={friendMessage.hy} darkSurface />
          </div>
        )}

        {audiencePoll && (
          <div className="rounded-lg bg-[#290810] border border-[#D8B46E]/35 p-4 space-y-2">
            <p className="text-xs font-semibold text-[#D8B46E]">
              Votación del público:
            </p>
            <div className="grid grid-cols-4 gap-3 items-end h-24 pt-2">
              {audiencePoll.map((pct, i) => (
                <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                  <span className="font-mono text-xs text-[#E7CB91] tabular-nums">
                    {pct}%
                  </span>
                  <div className="w-full bg-[#3E0D19] rounded-t h-16 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-[#C49645] transition-all duration-300"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs">{String.fromCharCode(65 + i)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4 Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt, idx) => {
            const isElim = eliminated.includes(idx);
            const isChosen = selected === idx;
            const revealRight =
              (status === 'correct' || status === 'lost' || status === 'won') &&
              idx === q.correctIndex;
            const revealWrong = status === 'lost' && isChosen && idx !== q.correctIndex;

            return (
              <button
                key={idx}
                type="button"
                disabled={isElim || status !== 'playing'}
                onClick={() => handleAnswer(idx)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  isElim
                    ? 'opacity-20 border-[#591424] bg-[#290810]'
                    : revealRight
                    ? 'bg-[#2D6A4F] border-[#95D5B2] text-white'
                    : revealWrong
                    ? 'bg-[#87233B] border-[#F28482] text-white'
                    : 'bg-[#3E0D19] border-[#D8B46E]/40 hover:bg-[#591424] hover:border-[#D8B46E]'
                }`}
              >
                <span className="font-mono text-xs text-[#D8B46E] mr-2 font-semibold">
                  {String.fromCharCode(65 + idx)}:
                </span>
                <span className="text-sm">{opt.es}</span>
              </button>
            );
          })}
        </div>

        {/* Status Footer */}
        {status !== 'playing' && (
          <div className="rounded-xl bg-[#290810] border border-[#D8B46E]/45 p-5 space-y-3">
            <p className="font-serif text-lg text-[#E7CB91]">
              {status === 'won'
                ? '¡Enhorabuena! Has ganado 1.000.000 € de dominio B1–B2.'
                : status === 'correct'
                ? `¡Respuesta correcta! Aseguras ${q.prize}.`
                : `Fin de la partida. Premio seguro conseguido: ${safePrize}.`}
            </p>
            <TranslatableText
              es={q.explanation.es}
              hy={q.explanation.hy}
              darkSurface
              esClassName="text-sm text-[#F2EAE0]"
            />
            {status === 'correct' ? (
              <button
                type="button"
                onClick={handleNextLevel}
                className="px-5 py-2.5 rounded-lg bg-[#C49645] text-[#290810] text-xs sm:text-sm font-semibold hover:bg-[#D8B46E]"
              >
                Siguiente nivel ({MILLIONAIRE_QUESTIONS[levelIdx + 1]?.prize})
              </button>
            ) : (
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C49645] text-[#290810] text-xs sm:text-sm font-semibold hover:bg-[#D8B46E]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Jugar de nuevo</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Prize Ladder */}
      <div className="lg:col-span-4 rounded-xl border border-[#E4D6C5] bg-[#290810] text-[#FAF6F0] p-4">
        <p className="text-xs text-[#D8B46E] mb-3 px-2">Escalera de premios (15 niveles)</p>
        <div className="space-y-1">
          {[...MILLIONAIRE_QUESTIONS].reverse().map((item) => {
            const idx = item.level - 1;
            const isCurrent = idx === levelIdx;
            const isSafe = item.level === 5 || item.level === 10 || item.level === 15;
            const isPassed = idx < levelIdx || status === 'won';
            return (
              <div
                key={item.level}
                className={`px-3 py-1.5 rounded flex items-center justify-between text-xs font-mono tabular-nums ${
                  isCurrent
                    ? 'bg-[#C49645] text-[#290810] font-bold'
                    : isPassed
                    ? 'text-[#D8B46E]'
                    : isSafe
                    ? 'text-[#FAF6F0] font-semibold'
                    : 'text-[#F2EAE0]/55'
                }`}
              >
                <span>{item.level.toString().padStart(2, '0')}</span>
                <span>{item.prize}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 4: LA RULETA DEL DEBATE (10 TEMAS)
========================================================= */
export const GameDebateWheel: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<(typeof DEBATE_WHEEL_TOPICS)[number] | null>(
    null
  );
  const [questionIdx, setQuestionIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const spinsRef = useRef(0);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setTimerRunning(false);
    const chosenIdx = Math.floor(Math.random() * DEBATE_WHEEL_TOPICS.length);
    const sliceDeg = 360 / DEBATE_WHEEL_TOPICS.length; // 36 deg
    // Pointer sits at top (270 deg in SVG coords, 0 deg at 12 o'clock if we start drawing at -90deg)
    const targetSliceCenter = chosenIdx * sliceDeg + sliceDeg / 2;
    const extraTurns = 360 * (4 + Math.floor(Math.random() * 2));
    const currentMod = rotation % 360;
    const delta = (360 - targetSliceCenter - currentMod + 360) % 360;
    setRotation((prev) => prev + extraTurns + delta);

    window.setTimeout(() => {
      const topic = DEBATE_WHEEL_TOPICS[chosenIdx];
      setSelectedTopic(topic);
      setQuestionIdx(Math.floor(Math.random() * topic.questions.length));
      setSecondsLeft(90);
      setSpinning(false);
      spinsRef.current += 1;
      onComplete(Math.min(100, spinsRef.current * 25));
    }, 3100);
  };

  const sliceAngle = 360 / DEBATE_WHEEL_TOPICS.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Animated SVG Wheel */}
      <div className="lg:col-span-6 flex flex-col items-center space-y-5">
        <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
          {/* Top Pointer */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-[#C49645]" />

          <svg
            viewBox="0 0 360 360"
            className="w-full h-full drop-shadow-md"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? 'transform 3s cubic-bezier(0.16, 1, 0.3, 1)'
                : 'none',
            }}
          >
            {DEBATE_WHEEL_TOPICS.map((topic, i) => {
              const startAngle = (i * sliceAngle - 90) * (Math.PI / 180);
              const endAngle = ((i + 1) * sliceAngle - 90) * (Math.PI / 180);
              const x1 = 180 + 168 * Math.cos(startAngle);
              const y1 = 180 + 168 * Math.sin(startAngle);
              const x2 = 180 + 168 * Math.cos(endAngle);
              const y2 = 180 + 168 * Math.sin(endAngle);
              const midDeg = i * sliceAngle + sliceAngle / 2 - 90;

              return (
                <g key={topic.id}>
                  <path
                    d={`M 180 180 L ${x1} ${y1} A 168 168 0 0 1 ${x2} ${y2} Z`}
                    fill={topic.color}
                    stroke="#FAF6F0"
                    strokeWidth="2"
                  />
                  <text
                    x="180"
                    y="180"
                    fill="#FAF6F0"
                    fontSize="10.5"
                    fontWeight="600"
                    textAnchor="end"
                    dominantBaseline="middle"
                    transform={`rotate(${midDeg} 180 180) translate(152, 0)`}
                  >
                    {topic.label}
                  </text>
                </g>
              );
            })}
            <circle cx="180" cy="180" r="28" fill="#FAF6F0" stroke="#C49645" strokeWidth="4" />
          </svg>
        </div>

        <button
          type="button"
          disabled={spinning}
          onClick={handleSpin}
          className="px-6 py-3 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424] disabled:opacity-50 transition-colors"
        >
          {spinning ? 'Girando la ruleta...' : 'Girar la ruleta del debate'}
        </button>
      </div>

      {/* Debate Prompt & Timer */}
      <div className="lg:col-span-6 rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        {!selectedTopic ? (
          <div className="py-10 text-center space-y-3">
            <TranslatableText
              as="h3"
              es="Gira la ruleta para elegir un tema de debate"
              hy="Պտտիր անիվը՝ բանավեճի թեմա ընտրելու համար"
              esClassName="font-serif text-2xl text-[#3E0D19] text-center"
            />
            <TranslatableText
              es="Aparecerá una pregunta aleatoria, un temporizador para tu intervención y expresiones útiles de nivel B1–B2."
              hy="Կհայտնվի պատահական հարց, ժամաչափ քո ելույթի համար և B1–B2 մակարդակի օգտակար արտահայտություններ։"
              esClassName="text-sm text-[#6B5459] text-center"
            />
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4D6C5] pb-3">
              <TranslatableText
                es={selectedTopic.label}
                hy={selectedTopic.labelHy}
                esClassName="font-serif text-2xl font-semibold text-[#6E1A2E]"
              />
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-[#8A6222]" />
                <span className="font-mono text-base font-semibold text-[#3E0D19] tabular-nums">
                  {Math.floor(secondsLeft / 60)}:
                  {(secondsLeft % 60).toString().padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="p-1.5 rounded bg-[#6E1A2E] text-[#FAF6F0]"
                  aria-label="Iniciar o pausar temporizador"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4 space-y-2">
              <TranslatableText
                es={selectedTopic.questions[questionIdx].es}
                hy={selectedTopic.questions[questionIdx].hy}
                esClassName="text-base sm:text-lg font-medium text-[#241418] leading-snug"
              />
              <button
                type="button"
                onClick={() => speakSpanish(selectedTopic.questions[questionIdx].es)}
                className="text-xs font-semibold text-[#8A6222] underline underline-offset-2"
              >
                Escuchar pregunta
              </button>
            </div>

            <div className="space-y-2">
              <TranslatableText
                inline
                es="Expresiones recomendadas para responder:"
                hy="Պատասխանելու համար խորհուրդ տրվող արտահայտություններ."
                esClassName="text-xs font-semibold text-[#8A6222]"
              />
              {selectedTopic.usefulExpressions.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-md bg-[#F7EFE0] border border-[#E4D6C5] px-3.5 py-2"
                >
                  <TranslatableText es={exp.es} hy={exp.hy} esClassName="text-sm text-[#3E0D19]" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
