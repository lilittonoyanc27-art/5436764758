import React, { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { DEBATE_EXPRESSIONS, DEBATE_THESES } from './dataConversation';
import { TranslatableText, useTranslationContext } from './TranslatableText';
import { speakSpanish } from './speech';

interface SectionDebateProps {
  usedExpressionIds: string[];
  onToggleExpressionUsed: (id: string) => void;
}

export const SectionDebate: React.FC<SectionDebateProps> = ({
  usedExpressionIds,
  onToggleExpressionUsed,
}) => {
  const [selectedThesisId, setSelectedThesisId] = useState(DEBATE_THESES[0].id);
  const [studentRole, setStudentRole] = useState<'favor' | 'contra'>('favor');
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);

  const activeThesis =
    DEBATE_THESES.find((t) => t.id === selectedThesisId) ?? DEBATE_THESES[0];

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1.5 border-b border-[#E4D6C5] pb-5">
        <div className="text-xs text-[#8A6222] flex flex-wrap items-center gap-2 tabular-nums">
          <span>18 expresiones de debate B1–B2</span>
          <span aria-hidden="true">·</span>
          <span>Practicadas en clase: {usedExpressionIds.length} / 18</span>
        </div>
        <TranslatableText
          as="h2"
          es="Expresiones para debatir y mesa de argumentación"
          hy="Բանավեճի արտահայտություններ և փաստարկման հարթակ"
          esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
        />
        <TranslatableText
          es="Haz clic en cada expresión para descubrir su traducción al armenio y un ejemplo contextual. Luego practica defendiendo una postura en la mesa de debate."
          hy="Սեղմիր յուրաքանչյուր արտահայտության վրա՝ տեսնելու նրա հայերեն թարգմանությունը և համատեքստային օրինակը։ Ապա կիրառիր դրանք բանավեճի սեղանի շուրջ։"
          esClassName="text-sm text-[#6B5459]"
        />
      </div>

      {/* Interactive Live Debate Table */}
      <div className="rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#6E1A2E] pb-5">
          <div className="space-y-1">
            <p className="text-xs text-[#D8B46E]">Mesa de debate en vivo</p>
            <TranslatableText
              as="h3"
              es="Argumenta con matices y pensamiento crítico"
              hy="Փաստարկիր նրբերանգներով և քննադատական մտածողությամբ"
              darkSurface
              esClassName="font-serif text-xl sm:text-2xl text-[#FAF6F0]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xl font-semibold text-[#E7CB91] tabular-nums min-w-[3.75rem]">
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C49645] text-[#290810] text-xs font-semibold hover:bg-[#D8B46E] whitespace-nowrap"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{timerRunning ? 'Pausar' : 'Iniciar turno'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(120);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8B46E]/40 text-xs text-[#FAF6F0] hover:bg-[#591424]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>2:00</span>
            </button>
          </div>
        </div>

        {/* Thesis selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {DEBATE_THESES.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedThesisId(t.id)}
              className={`px-3.5 py-2.5 rounded-lg text-left text-xs font-medium border transition-colors ${
                t.id === activeThesis.id
                  ? 'bg-[#C49645] text-[#290810] border-[#C49645]'
                  : 'bg-[#591424]/70 text-[#F2EAE0] border-[#6E1A2E] hover:bg-[#591424]'
              }`}
            >
              Tesis {idx + 1}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-[#290810]/75 border border-[#D8B46E]/30 p-5 space-y-3">
          <TranslatableText
            es={activeThesis.thesis.es}
            hy={activeThesis.thesis.hy}
            darkSurface
            esClassName="font-serif text-xl sm:text-2xl text-[#FAF6F0] leading-snug"
          />
          <TranslatableText
            es={activeThesis.nuanceNote.es}
            hy={activeThesis.nuanceNote.hy}
            darkSurface
            esClassName="text-xs sm:text-sm text-[#E7CB91]/90 leading-relaxed"
          />
        </div>

        {/* Role assignment */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#290810] rounded-lg">
            <button
              type="button"
              onClick={() => setStudentRole('favor')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                studentRole === 'favor'
                  ? 'bg-[#C49645] text-[#290810]'
                  : 'text-[#F2EAE0]/80'
              }`}
            >
              Alumno: A favor · Profesor: En contra
            </button>
            <button
              type="button"
              onClick={() => setStudentRole('contra')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                studentRole === 'contra'
                  ? 'bg-[#C49645] text-[#290810]'
                  : 'text-[#F2EAE0]/80'
              }`}
            >
              Alumno: En contra · Profesor: A favor
            </button>
          </div>
          <TranslatableText
            inline
            es="Marca abajo cada expresión conforme la utilices hablando."
            hy="Նշիր ներքևի յուրաքանչյուր արտահայտությունը՝ խոսելիս կիրառելուց հետո։"
            darkSurface
            esClassName="text-xs text-[#F2EAE0]/80"
          />
        </div>
      </div>

      {/* 18 Interactive Expression Cards */}
      <div className="space-y-4">
        <TranslatableText
          as="h3"
          es="Las 18 expresiones clave para debatir"
          hy="Բանավիճելու 18 առանցքային արտահայտությունները"
          esClassName="font-serif text-xl sm:text-2xl text-[#3E0D19]"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {DEBATE_EXPRESSIONS.map((exp) => {
            const used = usedExpressionIds.includes(exp.id);
            return (
              <DebateExpressionCard
                key={exp.id}
                expression={exp}
                used={used}
                onToggleUsed={() => onToggleExpressionUsed(exp.id)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface DebateExpressionCardProps {
  expression: (typeof DEBATE_EXPRESSIONS)[number];
  used: boolean;
  onToggleUsed: () => void;
}

const DebateExpressionCard: React.FC<DebateExpressionCardProps> = ({
  expression,
  used,
  onToggleUsed,
}) => {
  const { showAllTranslations, globalEpoch } = useTranslationContext();
  const [expanded, setExpanded] = useState(showAllTranslations);

  useEffect(() => {
    setExpanded(showAllTranslations);
  }, [showAllTranslations, globalEpoch]);

  return (
    <div
      className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
        used
          ? 'border-[#C49645] bg-[#FCF9F4]'
          : 'border-[#E4D6C5] bg-[#FCF9F4]'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <TranslatableText
            inline
            es={expression.functionLabel.es}
            hy={expression.functionLabel.hy}
            esClassName="text-xs text-[#8A6222]"
          />
          <button
            type="button"
            onClick={() => speakSpanish(expression.es)}
            title="Escuchar expresión"
            className="p-1.5 rounded-lg border border-[#E4D6C5] text-[#6E1A2E] hover:bg-[#F7EFE0] shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((p) => !p)}
          className="text-left w-full group space-y-2"
        >
          <p className="font-serif text-lg font-semibold text-[#3E0D19] group-hover:text-[#6E1A2E] transition-colors">
            {expression.es}
          </p>
          {expanded ? (
            <div className="space-y-2.5 pt-2 border-t border-[#E4D6C5]">
              <p className="font-armenian text-sm font-medium text-[#591424] bg-[#F7EFE0] border border-[#E4D6C5] rounded-md px-3 py-1.5">
                {expression.hy}
              </p>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#8A6222]">Ejemplo:</p>
                <p className="text-sm italic text-[#241418] leading-relaxed">
                  «{expression.example.es}»
                </p>
                <p className="font-armenian text-xs text-[#6B5459]">
                  {expression.example.hy}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#8E7A7F]">
              Haz clic para ver traducción al armenio y ejemplo
            </p>
          )}
        </button>
      </div>

      <div className="pt-3 border-t border-[#E4D6C5]/75 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((p) => !p)}
          className="text-xs text-[#6B5459] hover:text-[#3E0D19]"
        >
          {expanded ? 'Ocultar detalle' : 'Abrir detalle'}
        </button>
        <button
          type="button"
          onClick={onToggleUsed}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
            used
              ? 'bg-[#6E1A2E] text-[#FAF6F0]'
              : 'border border-[#E4D6C5] text-[#591424] hover:bg-[#F2EAE0]'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>{used ? 'Usada' : 'Marcar usada'}</span>
        </button>
      </div>
    </div>
  );
};
