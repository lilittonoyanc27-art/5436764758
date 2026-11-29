import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  DoorOpen,
  KeyRound,
  Lock,
  Monitor,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Swords,
  Trophy,
  Vault,
} from 'lucide-react';
import {
  ARGUMENT_BATTLE_TOPICS,
  DUEL_QUESTIONS,
  ESCAPE_PUZZLES,
  LIFE_BALANCE_SCENARIOS,
} from './dataGames';
import { APP_IMAGES } from './dataTranscript';
import { ImageWithFallback, TranslatableText } from './TranslatableText';

interface GameCommonProps {
  onComplete: (score: number) => void;
}

/* =========================================================
   JUEGO 9: EL DUELO INTELECTUAL (PROFESOR VS ALUMNO)
========================================================= */
export const GameIntellectualDuel: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [player1, setPlayer1] = useState('Profesor');
  const [player2, setPlayer2] = useState('Estudiante');
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [answeredOpt, setAnsweredOpt] = useState<number | null>(null);

  const activeTurn: 1 | 2 = qIdx % 2 === 0 ? 1 : 2;
  const activeName = activeTurn === 1 ? player1 : player2;
  const q = DUEL_QUESTIONS[qIdx];

  useEffect(() => {
    if (phase !== 'playing' || answeredOpt !== null) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setAnsweredOpt(-1); // timeout
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, answeredOpt, qIdx]);

  const startDuel = () => {
    setScore1(0);
    setScore2(0);
    setQIdx(0);
    setTimeLeft(20);
    setAnsweredOpt(null);
    setPhase('playing');
  };

  const handleAnswer = (optIdx: number) => {
    if (answeredOpt !== null) return;
    setAnsweredOpt(optIdx);
    if (optIdx === q.correctIndex) {
      const bonus = timeLeft >= 12 ? 15 : 10;
      if (activeTurn === 1) setScore1((s) => s + bonus);
      else setScore2((s) => s + bonus);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < DUEL_QUESTIONS.length) {
      setQIdx((i) => i + 1);
      setTimeLeft(20);
      setAnsweredOpt(null);
    } else {
      setPhase('finished');
      onComplete(Math.max(score1, score2));
    }
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-xl mx-auto rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-[#8A6222] text-xs font-semibold">
          <Swords className="w-4 h-4" />
          <span>Modo 2 jugadores por turnos</span>
        </div>
        <TranslatableText
          as="h3"
          es="Configura los nombres del duelo intelectual"
          hy="Սահմանիր ինտելեկտուալ մենամարտի մասնակիցների անունները"
          esClassName="font-serif text-2xl text-[#3E0D19]"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 text-xs font-semibold text-[#591424]">
            <span>Participante 1</span>
            <input
              type="text"
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#C49645] bg-[#FAF6F0] text-sm font-normal text-[#241418]"
            />
          </label>
          <label className="space-y-1.5 text-xs font-semibold text-[#591424]">
            <span>Participante 2</span>
            <input
              type="text"
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#C49645] bg-[#FAF6F0] text-sm font-normal text-[#241418]"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={startDuel}
          className="px-6 py-3 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
        >
          Iniciar duelo ({DUEL_QUESTIONS.length} rondas)
        </button>
      </div>
    );
  }

  if (phase === 'finished') {
    const winnerText =
      score1 > score2
        ? `¡Victoria para ${player1}!`
        : score2 > score1
        ? `¡Victoria para ${player2}!`
        : '¡Empate intelectual perfecto!';
    return (
      <div className="max-w-xl mx-auto rounded-xl border border-[#C49645] bg-[#FCF9F4] p-8 text-center space-y-5">
        <Trophy className="w-11 h-11 mx-auto text-[#A87A30]" />
        <h3 className="font-serif text-3xl text-[#3E0D19]">{winnerText}</h3>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4">
            <p className="text-xs text-[#8A6222]">{player1}</p>
            <p className="font-mono text-3xl font-bold text-[#3E0D19] tabular-nums">
              {score1}
            </p>
          </div>
          <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4">
            <p className="text-xs text-[#8A6222]">{player2}</p>
            <p className="font-mono text-3xl font-bold text-[#3E0D19] tabular-nums">
              {score2}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={startDuel}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Revancha</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Live Scoreboard */}
      <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#290810] text-[#FAF6F0] p-4 items-center">
        <div
          className={`rounded-lg p-3 border ${
            activeTurn === 1
              ? 'bg-[#6E1A2E] border-[#D8B46E]'
              : 'bg-[#3E0D19]/60 border-[#591424]'
          }`}
        >
          <p className="text-xs text-[#E7CB91] truncate">{player1}</p>
          <p className="font-mono text-2xl font-bold tabular-nums">{score1}</p>
        </div>

        <div className="text-center space-y-1">
          <p className="text-[11px] text-[#D8B46E] font-mono tabular-nums">
            Ronda {qIdx + 1}/{DUEL_QUESTIONS.length}
          </p>
          <p className="font-mono text-2xl font-bold text-[#FAF6F0] tabular-nums">
            {timeLeft}s
          </p>
          <p className="text-xs text-[#E7CB91] truncate">Turno: {activeName}</p>
        </div>

        <div
          className={`rounded-lg p-3 border text-right ${
            activeTurn === 2
              ? 'bg-[#6E1A2E] border-[#D8B46E]'
              : 'bg-[#3E0D19]/60 border-[#591424]'
          }`}
        >
          <p className="text-xs text-[#E7CB91] truncate">{player2}</p>
          <p className="font-mono text-2xl font-bold tabular-nums">{score2}</p>
        </div>
      </div>

      {/* Question */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-4">
        <TranslatableText
          es={q.question.es}
          hy={q.question.hy}
          esClassName="font-serif text-xl sm:text-2xl text-[#3E0D19]"
        />

        <div className="grid grid-cols-1 gap-2.5">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={answeredOpt !== null}
              onClick={() => handleAnswer(idx)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                answeredOpt !== null && idx === q.correctIndex
                  ? 'bg-[#EEF6F0] border-[#2D6A4F] text-[#1D4B2C] font-semibold'
                  : answeredOpt === idx && idx !== q.correctIndex
                  ? 'bg-[#FDF1F2] border-[#87233B] text-[#6E1A2E]'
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

        {answeredOpt !== null && (
          <div className="rounded-lg border border-[#E4D6C5] bg-[#F7EFE0] p-4 space-y-3">
            <p className="text-xs font-semibold text-[#591424]">
              {answeredOpt === -1
                ? 'Se agotó el tiempo.'
                : answeredOpt === q.correctIndex
                ? `¡Punto para ${activeName}!`
                : 'Respuesta incorrecta.'}
            </p>
            <TranslatableText es={q.explanation.es} hy={q.explanation.hy} esClassName="text-sm" />
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
            >
              {qIdx + 1 < DUEL_QUESTIONS.length ? 'Siguiente turno' : 'Ver podio final'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 10: ESCAPE ROOM — LA HABITACIÓN DEL SILENCIO
========================================================= */
export const GameEscapeRoom: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [activeObject, setActiveObject] = useState<
    'books' | 'computer' | 'clock' | 'notes' | 'safe' | 'door' | null
  >(null);
  const [safeCodeInput, setSafeCodeInput] = useState('');
  const [safeOpened, setSafeOpened] = useState(false);
  const [safeError, setSafeError] = useState(false);
  const [hasKey, setHasKey] = useState(false);
  const [escaped, setEscaped] = useState(false);
  const [puzzleFeedback, setPuzzleFeedback] = useState<string | null>(null);

  const discoveredDigits = ESCAPE_PUZZLES.map((p) =>
    solvedIds.includes(p.id) ? p.digitValue : '?'
  );

  const activePuzzle = ESCAPE_PUZZLES.find((p) => p.id === activeObject) ?? null;

  const handleSolveOption = (optIdx: number) => {
    if (!activePuzzle) return;
    if (optIdx === activePuzzle.correctIndex) {
      if (!solvedIds.includes(activePuzzle.id)) {
        setSolvedIds((prev) => [...prev, activePuzzle.id]);
      }
      setPuzzleFeedback('ok');
    } else {
      setPuzzleFeedback('wrong');
    }
  };

  const handleTrySafe = () => {
    if (safeCodeInput.trim() === '4739') {
      setSafeOpened(true);
      setHasKey(true);
      setSafeError(false);
    } else {
      setSafeError(true);
    }
  };

  const handleOpenDoor = () => {
    if (hasKey) {
      setEscaped(true);
      onComplete(100);
    }
  };

  const handleRestart = () => {
    setSolvedIds([]);
    setActiveObject(null);
    setSafeCodeInput('');
    setSafeOpened(false);
    setSafeError(false);
    setHasKey(false);
    setEscaped(false);
    setPuzzleFeedback(null);
  };

  return (
    <div className="space-y-5">
      {/* Inventory & Code Bar */}
      <div className="rounded-xl bg-[#290810] text-[#FAF6F0] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <TranslatableText
            es="Explora los objetos de la habitación para descubrir los 4 dígitos de la caja fuerte y escapar."
            hy="Ուսումնասիրիր սենյակի իրերը՝ չհրկիզվող պահարանի 4 թվանշանները գտնելու և դուրս գալու համար։"
            darkSurface
            esClassName="text-sm text-[#FAF6F0]"
          />
          <p className="text-xs text-[#E7CB91]">
            Objetos interactivos: Estantería · Ordenador · Reloj · Cuaderno · Caja fuerte · Puerta
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono text-sm">
            <span className="text-xs text-[#D8B46E] mr-1">Código:</span>
            {discoveredDigits.map((d, i) => (
              <span
                key={i}
                className={`w-7 h-8 rounded flex items-center justify-center border tabular-nums font-bold ${
                  d === '?'
                    ? 'border-[#6E1A2E] bg-[#3E0D19] text-[#F2EAE0]/50'
                    : 'border-[#D8B46E] bg-[#C49645] text-[#290810]'
                }`}
              >
                {d}
              </span>
            ))}
          </div>
          {hasKey && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E7CB91]">
              <KeyRound className="w-4 h-4" />
              Llave obtenida
            </span>
          )}
        </div>
      </div>

      {escaped ? (
        <div className="rounded-xl border border-[#C49645] bg-[#FCF9F4] p-8 text-center space-y-4">
          <DoorOpen className="w-11 h-11 mx-auto text-[#A87A30]" />
          <TranslatableText
            as="h3"
            es="¡Has salido de La habitación del silencio!"
            hy="Դու հաջողությամբ դուրս եկար «Լռության սենյակից»։"
            esClassName="font-serif text-3xl text-[#3E0D19] text-center"
          />
          <TranslatableText
            es="Has resuelto los cuatro enigmas lingüísticos, descifrado el código 4739 y demostrado tu concentración en español B1–B2."
            hy="Դու լուծեցիր չորս լեզվական հանելուկները, բացեցիր 4739 գաղտնաբառը և ապացուցեցիր քո կենտրոնացումը B1–B2 իսպաներենում։"
            esClassName="text-sm text-[#591424] text-center max-w-lg mx-auto"
          />
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Volver a entrar en la habitación</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Illustrated Interactive Room */}
          <div className="xl:col-span-7 space-y-3">
            <div className="relative rounded-xl overflow-hidden border border-[#C49645]/60 bg-[#290810] aspect-video">
              <ImageWithFallback
                src={APP_IMAGES.escapeRoom}
                alt="La habitación del silencio — Escape Room interactivo"
                fallbackTitle="La habitación del silencio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#290810]/20" />

              {/* Interactive Hotspots matching exact artwork objects */}
              {[
                { id: 'books' as const, label: 'Libros', left: '22%', top: '28%', icon: BookOpen },
                { id: 'clock' as const, label: 'Reloj', left: '60%', top: '20%', icon: Clock },
                { id: 'computer' as const, label: 'Ordenador', left: '49%', top: '56%', icon: Monitor },
                { id: 'notes' as const, label: 'Cuaderno', left: '41%', top: '79%', icon: NotebookPen },
                { id: 'safe' as const, label: 'Caja fuerte', left: '15%', top: '76%', icon: Vault },
                { id: 'door' as const, label: 'Puerta', left: '84%', top: '48%', icon: hasKey ? DoorOpen : Lock },
              ].map((spot) => {
                const Icon = spot.icon;
                const isSolved =
                  solvedIds.includes(spot.id) ||
                  (spot.id === 'safe' && safeOpened);
                const isSelected = activeObject === spot.id;

                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      setActiveObject(spot.id);
                      setPuzzleFeedback(null);
                      setSafeError(false);
                    }}
                    style={{ left: spot.left, top: spot.top }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border shadow-md transition-transform hover:scale-105 whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#C49645] text-[#290810] border-[#FAF6F0]'
                        : isSolved
                        ? 'bg-[#2D6A4F] text-[#FAF6F0] border-[#95D5B2]'
                        : 'bg-[#290810]/90 text-[#FAF6F0] border-[#D8B46E]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{spot.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Accessible Object Buttons below image for mobile convenience */}
            <div className="flex flex-wrap gap-2">
              {(['books', 'computer', 'clock', 'notes', 'safe', 'door'] as const).map(
                (objId) => {
                  const labels: Record<typeof objId, string> = {
                    books: '1. Libros',
                    computer: '2. Ordenador',
                    clock: '3. Reloj',
                    notes: '4. Cuaderno',
                    safe: '5. Caja fuerte',
                    door: '6. Puerta',
                  };
                  return (
                    <button
                      key={objId}
                      type="button"
                      onClick={() => {
                        setActiveObject(objId);
                        setPuzzleFeedback(null);
                        setSafeError(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                        activeObject === objId
                          ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                          : 'bg-[#FCF9F4] text-[#3E0D19] border-[#E4D6C5] hover:bg-[#F7EFE0]'
                      }`}
                    >
                      {labels[objId]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Right Inspection Panel */}
          <div className="xl:col-span-5 rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-4">
            {!activeObject && (
              <div className="py-8 text-center space-y-2">
                <TranslatableText
                  as="h3"
                  es="Selecciona un objeto en la habitación"
                  hy="Ընտրիր որևէ առարկա սենյակում"
                  esClassName="font-serif text-xl text-[#3E0D19] text-center"
                />
                <TranslatableText
                  es="Empieza por los libros, el ordenador, el reloj y el cuaderno para reunir los cuatro dígitos secretos."
                  hy="Սկսիր գրքերից, համակարգչից, ժամացույցից և նոթատետրից՝ չորս գաղտնի թվանշանները հավաքելու համար։"
                  esClassName="text-sm text-[#6B5459] text-center"
                />
              </div>
            )}

            {activePuzzle && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#8A6222]">
                  <span>Enigma #{activePuzzle.digitPosition}</span>
                  {solvedIds.includes(activePuzzle.id) && (
                    <span className="font-semibold text-[#1D4B2C]">
                      Dígito revelado: {activePuzzle.digitValue}
                    </span>
                  )}
                </div>
                <TranslatableText
                  as="h3"
                  es={activePuzzle.objectLabel.es}
                  hy={activePuzzle.objectLabel.hy}
                  esClassName="font-serif text-xl text-[#3E0D19]"
                />
                <TranslatableText
                  es={activePuzzle.story.es}
                  hy={activePuzzle.story.hy}
                  esClassName="text-xs sm:text-sm text-[#6B5459]"
                />
                <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-3.5">
                  <TranslatableText
                    es={activePuzzle.question.es}
                    hy={activePuzzle.question.hy}
                    esClassName="text-sm font-medium text-[#241418]"
                  />
                </div>
                <div className="space-y-2">
                  {activePuzzle.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSolveOption(idx)}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] hover:bg-[#F7EFE0] text-sm text-[#241418]"
                    >
                      {opt.es}
                    </button>
                  ))}
                </div>

                {puzzleFeedback === 'ok' && (
                  <div className="rounded-lg bg-[#EEF6F0] border border-[#BBD8C3] p-3.5 text-sm text-[#1D4B2C]">
                    <TranslatableText
                      es={activePuzzle.rewardMessage.es}
                      hy={activePuzzle.rewardMessage.hy}
                    />
                  </div>
                )}
                {puzzleFeedback === 'wrong' && (
                  <div className="rounded-lg bg-[#FDF1F2] border border-[#E7B8C1] p-3.5 text-sm text-[#6E1A2E]">
                    <TranslatableText
                      es="Ese no es el mecanismo correcto. Revisa la pista y vuelve a intentarlo."
                      hy="Դա ճիշտ լուծումը չէ։ Վերանայիր հարցը և կրկին փորձիր։"
                    />
                  </div>
                )}
              </div>
            )}

            {activeObject === 'safe' && (
              <div className="space-y-4">
                <TranslatableText
                  as="h3"
                  es="La caja fuerte de hierro"
                  hy="Երկաթե չհրկիզվող պահարանը"
                  esClassName="font-serif text-xl text-[#3E0D19]"
                />
                {safeOpened ? (
                  <div className="rounded-lg bg-[#EEF6F0] border border-[#BBD8C3] p-4 space-y-2 text-sm text-[#1D4B2C]">
                    <div className="flex items-center gap-2 font-semibold">
                      <KeyRound className="w-4 h-4" />
                      <span>¡Caja fuerte abierta!</span>
                    </div>
                    <TranslatableText
                      es="Has recogido la llave maestra de latón. Dirígete ahora a la puerta de roble para salir."
                      hy="Դու վերցրեցիր արույրե գլխավոր բանալին։ Այժմ մոտեցիր կաղնե դռանը՝ դուրս գալու համար։"
                    />
                  </div>
                ) : (
                  <>
                    <TranslatableText
                      es="Introduce el código de 4 dígitos descubierto en los libros, el ordenador, el reloj y el cuaderno."
                      hy="Մուտքագրիր գրքերում, համակարգչում, ժամացույցում և նոթատետրում հայտնաբերված 4-նիշ գաղտնաբառը։"
                      esClassName="text-sm text-[#6B5459]"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={4}
                        value={safeCodeInput}
                        onChange={(e) => {
                          setSafeCodeInput(e.target.value.replace(/\D/g, ''));
                          setSafeError(false);
                        }}
                        placeholder="0000"
                        className="w-32 px-4 py-2.5 rounded-lg border border-[#C49645] bg-[#FAF6F0] font-mono text-lg tracking-widest text-center text-[#3E0D19]"
                      />
                      <button
                        type="button"
                        onClick={handleTrySafe}
                        className="px-4 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
                      >
                        Abrir caja
                      </button>
                    </div>
                    {safeError && (
                      <TranslatableText
                        es="Código incorrecto. Revisa los 4 objetos de la habitación."
                        hy="Սխալ գաղտնաբառ։ Ստուգիր սենյակի 4 առարկաները։"
                        esClassName="text-xs text-[#6E1A2E]"
                      />
                    )}
                  </>
                )}
              </div>
            )}

            {activeObject === 'door' && (
              <div className="space-y-4">
                <TranslatableText
                  as="h3"
                  es="La puerta de salida"
                  hy="Ելքի դուռը"
                  esClassName="font-serif text-xl text-[#3E0D19]"
                />
                {hasKey ? (
                  <>
                    <TranslatableText
                      es="Tienes la llave en la mano. Gira la cerradura para completar el desafío."
                      hy="Բանալին քո ձեռքում է։ Պտտիր կողպեքը՝ փորձությունն ավարտելու համար։"
                      esClassName="text-sm text-[#1D4B2C]"
                    />
                    <button
                      type="button"
                      onClick={handleOpenDoor}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#591424]"
                    >
                      <DoorOpen className="w-4 h-4" />
                      <span>Abrir puerta y salir</span>
                    </button>
                  </>
                ) : (
                  <TranslatableText
                    es="La puerta está cerrada con llave. Necesitas abrir primero la caja fuerte con el código de 4 dígitos."
                    hy="Դուռը կողպված է։ Նախ պետք է 4-նիշ գաղտնաբառով բացել չհրկիզվող պահարանը։"
                    esClassName="text-sm text-[#6B5459]"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   JUEGO 11: EL EQUILIBRIO DE LA VIDA (5 SITUACIONES)
========================================================= */
export const GameLifeBalance: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [reflection, setReflection] = useState('');
  const [completedScenarios, setCompletedScenarios] = useState<string[]>([]);

  const scenario = LIFE_BALANCE_SCENARIOS[scenarioIdx];
  const chosenOption = scenario.choices.find((c) => c.id === chosenId) ?? null;

  const handleChoose = (id: string) => {
    setChosenId(id);
    if (!completedScenarios.includes(scenario.id)) {
      const next = [...completedScenarios, scenario.id];
      setCompletedScenarios(next);
      onComplete(Math.round((next.length / LIFE_BALANCE_SCENARIOS.length) * 100));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {LIFE_BALANCE_SCENARIOS.map((sc, i) => {
          const done = completedScenarios.includes(sc.id);
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setScenarioIdx(i);
                setChosenId(null);
                setReflection('');
              }}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                i === scenarioIdx
                  ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                  : done
                  ? 'bg-[#F7EFE0] text-[#591424] border-[#C49645]'
                  : 'bg-[#FCF9F4] text-[#3E0D19] border-[#E4D6C5] hover:bg-[#F2EAE0]'
              }`}
            >
              Situación {i + 1}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#8A6222]">
            <Scale className="w-4 h-4" />
            <span>Simulador reflexivo · Sin respuestas «correctas» ni «incorrectas»</span>
          </div>
          <TranslatableText
            as="h3"
            es={scenario.title.es}
            hy={scenario.title.hy}
            esClassName="font-serif text-xl sm:text-2xl text-[#3E0D19]"
          />
          <TranslatableText
            es={scenario.situation.es}
            hy={scenario.situation.hy}
            esClassName="text-base text-[#241418] leading-relaxed"
          />
        </div>

        <div className="space-y-2.5">
          <TranslatableText
            inline
            es="¿Cómo reaccionarías en esta situación?"
            hy="Ինչպե՞ս կարձագանքեիր այս իրավիճակում։"
            esClassName="text-xs font-semibold text-[#8A6222]"
          />
          {scenario.choices.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleChoose(ch.id)}
              className={`w-full text-left rounded-xl border p-4 transition-colors ${
                chosenId === ch.id
                  ? 'bg-[#3E0D19] text-[#FAF6F0] border-[#3E0D19]'
                  : 'bg-[#FAF6F0] border-[#E4D6C5] text-[#241418] hover:bg-[#F7EFE0]'
              }`}
            >
              <TranslatableText
                es={ch.reaction.es}
                hy={ch.reaction.hy}
                darkSurface={chosenId === ch.id}
                esClassName="text-sm sm:text-base leading-relaxed"
              />
            </button>
          ))}
        </div>

        {chosenOption && (
          <div className="rounded-xl border border-[#C49645] bg-[#F7EFE0]/75 p-5 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#8A6222]">
                Posibles consecuencias de tu decisión
              </p>
              <TranslatableText
                es={chosenOption.consequence.es}
                hy={chosenOption.consequence.hy}
                esClassName="text-sm sm:text-base text-[#241418] leading-relaxed"
              />
            </div>

            <div className="pt-3 border-t border-[#E4D6C5] space-y-2">
              <TranslatableText
                es={`Para debatir en clase: ${chosenOption.reflectionPrompt.es}`}
                hy={chosenOption.reflectionPrompt.hy}
                esClassName="text-sm font-semibold text-[#6E1A2E]"
              />
              <textarea
                rows={2}
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="Expresa brevemente tu opinión personal en español..."
                className="w-full rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] p-3 text-sm text-[#241418]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   JUEGO 12: LA BATALLA DE LOS ARGUMENTOS
========================================================= */
export const GameArgumentBattle: React.FC<GameCommonProps> = ({ onComplete }) => {
  const [topicIdx, setTopicIdx] = useState(0);
  const [proText, setProText] = useState('');
  const [contraText, setContraText] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [running, setRunning] = useState(false);
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);

  const topic = ARGUMENT_BATTLE_TOPICS[topicIdx];

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const handleSaveBattle = () => {
    if (!proText.trim() || !contraText.trim()) return;
    if (!completedTopics.includes(topic.id)) {
      const next = [...completedTopics, topic.id];
      setCompletedTopics(next);
      onComplete(Math.round((next.length / ARGUMENT_BATTLE_TOPICS.length) * 100));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {ARGUMENT_BATTLE_TOPICS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTopicIdx(i);
                setProText('');
                setContraText('');
                setShowHints(false);
                setSecondsLeft(120);
                setRunning(false);
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                i === topicIdx
                  ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                  : completedTopics.includes(t.id)
                  ? 'bg-[#F7EFE0] text-[#591424] border-[#C49645]'
                  : 'bg-[#FCF9F4] text-[#3E0D19] border-[#E4D6C5]'
              }`}
            >
              Afirmación {i + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-base font-semibold text-[#3E0D19] tabular-nums">
            {Math.floor(secondsLeft / 60)}:
            {(secondsLeft % 60).toString().padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pausar' : 'Temporizador'}</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-6 space-y-5">
        <div className="rounded-xl bg-[#3E0D19] text-[#FAF6F0] p-5 space-y-2.5">
          <p className="text-xs text-[#D8B46E]">Afirmación para debatir</p>
          <TranslatableText
            as="h3"
            es={`«${topic.statement.es}»`}
            hy={topic.statement.hy}
            darkSurface
            esClassName="font-serif text-xl sm:text-2xl text-[#FAF6F0]"
          />
          <TranslatableText
            es={topic.criticalNote.es}
            hy={topic.criticalNote.hy}
            darkSurface
            esClassName="text-xs text-[#E7CB91]/90 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <TranslatableText
              inline
              es="Argumentos a favor"
              hy="Կողմ փաստարկներ"
              esClassName="text-sm font-semibold text-[#1D4B2C]"
            />
            <textarea
              rows={4}
              value={proText}
              onChange={(e) => setProText(e.target.value)}
              placeholder="Escribe al menos un argumento a favor usando conectores B1–B2..."
              className="w-full rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-3 text-sm text-[#241418]"
            />
          </div>

          <div className="space-y-2">
            <TranslatableText
              inline
              es="Argumentos en contra"
              hy="Դեմ փաստարկներ"
              esClassName="text-sm font-semibold text-[#6E1A2E]"
            />
            <textarea
              rows={4}
              value={contraText}
              onChange={(e) => setContraText(e.target.value)}
              placeholder="Escribe al menos un argumento en contra o un matiz crítico..."
              className="w-full rounded-lg border border-[#E4D6C5] bg-[#FAF6F0] p-3 text-sm text-[#241418]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowHints((s) => !s)}
            className="px-4 py-2 rounded-lg border border-[#C49645] text-[#591424] text-xs font-semibold hover:bg-[#F7EFE0]"
          >
            {showHints
              ? 'Ocultar pistas y ejemplos'
              : 'Ver pistas, ejemplos y conectores útiles'}
          </button>

          <button
            type="button"
            disabled={!proText.trim() || !contraText.trim()}
            onClick={handleSaveBattle}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#591424] disabled:opacity-40"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Registrar ronda completada</span>
          </button>
        </div>

        {completedTopics.includes(topic.id) && (
          <div className="rounded-lg bg-[#EEF6F0] border border-[#BBD8C3] p-3.5 text-sm text-[#1D4B2C]">
            <TranslatableText
              es="¡Ronda registrada! Ahora defiende ambos puntos de vista en voz alta con tu profesor."
              hy="Փուլը գրանցված է։ Այժմ բարձրաձայն ներկայացրու երկու տեսակետներն էլ քո ուսուցչի հետ։"
            />
          </div>
        )}

        {showHints && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#E4D6C5]">
            <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4 space-y-2">
              <p className="text-xs font-semibold text-[#1D4B2C]">Ejemplos a favor</p>
              {topic.proHints.map((h, i) => (
                <TranslatableText key={i} es={`• ${h.es}`} hy={h.hy} esClassName="text-xs sm:text-sm" />
              ))}
            </div>
            <div className="rounded-lg bg-[#FAF6F0] border border-[#E4D6C5] p-4 space-y-2">
              <p className="text-xs font-semibold text-[#6E1A2E]">Ejemplos en contra</p>
              {topic.contraHints.map((h, i) => (
                <TranslatableText key={i} es={`• ${h.es}`} hy={h.hy} esClassName="text-xs sm:text-sm" />
              ))}
            </div>
            <div className="md:col-span-2 rounded-lg bg-[#F7EFE0] border border-[#E4D6C5] p-4 space-y-2">
              <p className="text-xs font-semibold text-[#8A6222]">
                Construcciones conversacionales útiles
              </p>
              {topic.usefulStructures.map((s, i) => (
                <TranslatableText key={i} es={`— ${s.es}`} hy={s.hy} esClassName="text-sm text-[#3E0D19]" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
