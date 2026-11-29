import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  GameConcentration,
  GameDebateWheel,
  GameMaze,
  GameMillionaire,
} from './GamesSetA';
import {
  GameErrorDetective,
  GameListenComplete,
  GameMemory,
  GameSentenceBuilder,
} from './GamesSetB';
import {
  GameArgumentBattle,
  GameEscapeRoom,
  GameIntellectualDuel,
  GameLifeBalance,
} from './GamesSetC';
import { AppProgress } from './types';
import { TranslatableText } from './TranslatableText';

interface SectionGamesProps {
  gamesCompleted: AppProgress['gamesCompleted'];
  onRecordGameResult: (gameId: string, score: number, completed?: boolean) => void;
  localVideoUrl: string | null;
}

interface GameMeta {
  id: string;
  number: string;
  title: string;
  titleHy: string;
  subtitle: string;
  subtitleHy: string;
  focus: string;
}

const GAMES_LIST: GameMeta[] = [
  {
    id: 'maze',
    number: '01',
    title: 'El laberinto de la mente',
    titleHy: 'Մտքի լաբիրինթոսը',
    subtitle: 'Abre cinco cámaras resolviendo enigmas lingüísticos y gramaticales.',
    subtitleHy: 'Բացիր հինգ սրահ՝ լուծելով լեզվական և քերականական հանելուկներ։',
    focus: 'Gramática · Léxico',
  },
  {
    id: 'concentration',
    number: '02',
    title: 'El desafío de la concentración',
    titleHy: 'Կենտրոնացման մարտահրավերը',
    subtitle: 'Elige contrarreloj palabras del vídeo ignorando distractores crecientes.',
    subtitleHy: 'Ժամանակի դեմ պայքարում ընտրիր տեսանյութի բառերը՝ անտեսելով շեղող տարրերը։',
    focus: 'Atención · Velocidad',
  },
  {
    id: 'millionaire',
    number: '03',
    title: '¿Quién quiere ser millonario?',
    titleHy: 'Ո՞վ է ուզում դառնալ միլիոնատեր',
    subtitle: '15 niveles, escalera de premios y tres comodines reales (50:50, amigo, público).',
    subtitleHy: '15 մակարդակ, մրցանակային սանդուղք և երեք իրական հուշում (50:50, ընկեր, դահլիճ)։',
    focus: 'B1–B2 integral',
  },
  {
    id: 'wheel',
    number: '04',
    title: 'La ruleta del debate',
    titleHy: 'Բանավեճի անիվը',
    subtitle: '10 temas psicológicos, pregunta aleatoria, temporizador y expresiones modelo.',
    subtitleHy: '10 հոգեբանական թեմա, պատահական հարց, ժամաչափ և օգտակար արտահայտություններ։',
    focus: 'Expresión oral',
  },
  {
    id: 'memory',
    number: '05',
    title: 'Memory bilingüe',
    titleHy: 'Երկլեզու հիշողության խաղ',
    subtitle: 'Encuentra pares español–armenio en tres niveles de dificultad.',
    subtitleHy: 'Գտիր իսպաներեն–հայերեն զույգերը բարդության երեք մակարդակում։',
    focus: 'Vocabulario ES–HY',
  },
  {
    id: 'builder',
    number: '06',
    title: 'Reconstruye la frase',
    titleHy: 'Վերականգնիր նախադասությունը',
    subtitle: 'Arrastra o pulsa palabras desordenadas para recomponer citas del vídeo.',
    subtitleHy: 'Քաշիր կամ սեղմիր խառնված բառերը՝ տեսանյութի նախադասությունները վերականգնելու համար։',
    focus: 'Sintaxis',
  },
  {
    id: 'detective',
    number: '07',
    title: 'Detective de errores',
    titleHy: 'Սխալների հետախույզ',
    subtitle: 'Localiza el fallo gramatical oculto en cada expediente y corrígelo.',
    subtitleHy: 'Գտիր քերականական սխալը յուրաքանչյուր գործում և ուղղիր այն։',
    focus: 'Subjuntivo · Precisión',
  },
  {
    id: 'listen',
    number: '08',
    title: 'Escucha y completa',
    titleHy: 'Լսիր և լրացրու',
    subtitle: 'Escucha fragmentos del vídeo (o voz sintetizada) y completa las palabras.',
    subtitleHy: 'Լսիր տեսանյութի հատվածները (կամ սինթեզված ձայնը) և լրացրու բաց թողնված բառերը։',
    focus: 'Comprensión auditiva',
  },
  {
    id: 'duel',
    number: '09',
    title: 'El duelo intelectual',
    titleHy: 'Ինտելեկտուալ մենամարտ',
    subtitle: 'Competición por turnos profesor contra estudiante con marcador y podio.',
    subtitleHy: 'Հերթականությամբ մրցակցություն ուսուցչի և ուսանողի միջև՝ հաշվետախտակով։',
    focus: '2 jugadores',
  },
  {
    id: 'escape',
    number: '10',
    title: 'Escape Room: La habitación del silencio',
    titleHy: 'Քվեստ սենյակ՝ Լռության սենյակը',
    subtitle: 'Investiga libros, ordenador, reloj y cuaderno para abrir la caja fuerte y escapar.',
    subtitleHy: 'Ուսումնասիրիր գրքերը, համակարգիչը, ժամացույցը և նոթատետրը՝ պահարանն ու դուռը բացելու համար։',
    focus: 'Enigmas interactivos',
  },
  {
    id: 'balance',
    number: '11',
    title: 'El equilibrio de la vida',
    titleHy: 'Կյանքի հավասարակշռությունը',
    subtitle: 'Toma decisiones en cinco dilemas cotidianos y analiza sus consecuencias.',
    subtitleHy: 'Կայացրու որոշումներ հինգ կենսական իրավիճակում և վերլուծիր հետևանքները։',
    focus: 'Pragmática · Límites',
  },
  {
    id: 'arguments',
    number: '12',
    title: 'La batalla de los argumentos',
    titleHy: 'Փաստարկների պայքար',
    subtitle: 'Defiende argumentos a favor y en contra con rigor y pensamiento crítico.',
    subtitleHy: 'Ներկայացրու կողմ և դեմ փաստարկներ՝ քննադատական մտածողությամբ։',
    focus: 'Debate B2',
  },
];

export const SectionGames: React.FC<SectionGamesProps> = ({
  gamesCompleted,
  onRecordGameResult,
  localVideoUrl,
}) => {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gameStageRef = useRef<HTMLDivElement | null>(null);

  const activeMeta = GAMES_LIST.find((g) => g.id === activeGameId) ?? null;

  const toggleFullscreen = () => {
    const el = gameStageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen?.()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  if (activeMeta) {
    const handleComplete = (score: number) => {
      onRecordGameResult(activeMeta.id, score, true);
    };

    return (
      <div
        ref={gameStageRef}
        className={`space-y-6 ${
          isFullscreen ? 'bg-[#FAF6F0] p-6 sm:p-8 overflow-y-auto h-screen' : ''
        }`}
      >
        {/* Active Game Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D6C5] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {});
                  setIsFullscreen(false);
                }
                setActiveGameId(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-xs sm:text-sm font-medium text-[#3E0D19] hover:bg-[#F2EAE0] whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Todos los juegos</span>
            </button>
            <div>
              <p className="font-mono text-xs text-[#8A6222]">
                Juego {activeMeta.number} · {activeMeta.focus}
              </p>
              <TranslatableText
                as="h2"
                es={activeMeta.title}
                hy={activeMeta.titleHy}
                esClassName="font-serif text-xl sm:text-2xl text-[#3E0D19]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#C49645] bg-[#FCF9F4] text-xs sm:text-sm font-medium text-[#591424] hover:bg-[#F7EFE0] whitespace-nowrap"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                <span>Salir de pantalla completa</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span>Pantalla completa</span>
              </>
            )}
          </button>
        </div>

        {/* Active Game Content */}
        <div>
          {activeMeta.id === 'maze' && <GameMaze onComplete={handleComplete} />}
          {activeMeta.id === 'concentration' && (
            <GameConcentration onComplete={handleComplete} />
          )}
          {activeMeta.id === 'millionaire' && (
            <GameMillionaire onComplete={handleComplete} />
          )}
          {activeMeta.id === 'wheel' && (
            <GameDebateWheel onComplete={handleComplete} />
          )}
          {activeMeta.id === 'memory' && <GameMemory onComplete={handleComplete} />}
          {activeMeta.id === 'builder' && (
            <GameSentenceBuilder onComplete={handleComplete} />
          )}
          {activeMeta.id === 'detective' && (
            <GameErrorDetective onComplete={handleComplete} />
          )}
          {activeMeta.id === 'listen' && (
            <GameListenComplete
              onComplete={handleComplete}
              localVideoUrl={localVideoUrl}
            />
          )}
          {activeMeta.id === 'duel' && (
            <GameIntellectualDuel onComplete={handleComplete} />
          )}
          {activeMeta.id === 'escape' && (
            <GameEscapeRoom onComplete={handleComplete} />
          )}
          {activeMeta.id === 'balance' && (
            <GameLifeBalance onComplete={handleComplete} />
          )}
          {activeMeta.id === 'arguments' && (
            <GameArgumentBattle onComplete={handleComplete} />
          )}
        </div>
      </div>
    );
  }

  const completedCount = Object.values(gamesCompleted).filter(
    (g) => g.completed
  ).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-[#E4D6C5] pb-5">
        <div className="text-xs text-[#8A6222] flex items-center gap-2 tabular-nums">
          <span>12 juegos interactivos completos</span>
          <span aria-hidden="true">·</span>
          <span>Superados: {completedCount} / 12</span>
          <span aria-hidden="true">·</span>
          <span>Modo pantalla completa disponible</span>
        </div>
        <TranslatableText
          as="h2"
          es="Sala de juegos intelectuales"
          hy="Ինտելեկտուալ խաղերի սրահ"
          esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
        />
        <TranslatableText
          es="Practica vocabulario, subjuntivo, comprensión auditiva y debate con doce mecánicas variadas diseñadas para adultos de nivel B1–B2."
          hy="Զարգացրու բառապաշարը, ստորադասական եղանակը, լսողական ընկալումը և բանավեճը B1–B2 մակարդակի մեծահասակների համար ստեղծված տասներկու խաղերով։"
          esClassName="text-sm text-[#6B5459]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {GAMES_LIST.map((game) => {
          const stat = gamesCompleted[game.id];
          const done = Boolean(stat?.completed);

          return (
            <div
              key={game.id}
              className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-5 flex flex-col justify-between gap-4 hover:border-[#C49645] transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#8A6222]">
                  <span className="font-mono font-semibold tabular-nums">
                    {game.number} · {game.focus}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[#1D4B2C] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completado</span>
                    </span>
                  )}
                </div>

                <TranslatableText
                  as="h3"
                  es={game.title}
                  hy={game.titleHy}
                  esClassName="font-serif text-xl font-semibold text-[#3E0D19]"
                />
                <TranslatableText
                  es={game.subtitle}
                  hy={game.subtitleHy}
                  esClassName="text-sm text-[#6B5459] leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-[#E4D6C5]/75 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#8E7A7F] tabular-nums">
                  {stat ? `Mejor marca: ${stat.bestScore}` : 'Sin jugar aún'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGameId(game.id)}
                  className="px-4 py-2 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-xs font-semibold hover:bg-[#591424] transition-colors whitespace-nowrap"
                >
                  Jugar ahora
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
