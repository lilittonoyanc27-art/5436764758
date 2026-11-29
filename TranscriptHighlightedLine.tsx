import React, { useMemo, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { speakSpanish } from './speech';

interface KeyTermMatch {
  pattern: string;
  hy: string;
  baseEs: string;
}

// Original words and expressions directly from the video transcript (ordered longest-first for greedy matching)
const TRANSCRIPT_KEY_TERMS: KeyTermMatch[] = [
  { pattern: 'coeficiente intelectual alto', baseEs: 'coeficiente intelectual alto', hy: 'ինտելեկտի բարձր գործակից' },
  { pattern: 'alto coeficiente intelectual', baseEs: 'alto coeficiente intelectual', hy: 'ինտելեկտի բարձր գործակից' },
  { pattern: 'cognición introspectiva', baseEs: 'cognición introspectiva', hy: 'ինքնավերլուծական ճանաչողություն' },
  { pattern: 'música para sus oídos', baseEs: 'música para sus oídos', hy: 'երաժշտություն նրանց ականջների համար' },
  { pattern: 'aumento de dopamina', baseEs: 'aumento de dopamina', hy: 'դոպամինի մակարդակի բարձրացում' },
  { pattern: 'tres de la madrugada', baseEs: 'tres de la madrugada', hy: 'գիշերվա ժամը երեքին' },
  { pattern: 'charla superficial', baseEs: 'charla superficial', hy: 'մակերեսային զրույց' },
  { pattern: 'gestión energética', baseEs: 'gestión energética', hy: 'էներգիայի կառավարում' },
  { pattern: 'trabajo profundo', baseEs: 'trabajo profundo', hy: 'խոր կենտրոնացում պահանջող աշխատանք' },
  { pattern: 'conexión social', baseEs: 'conexión social', hy: 'սոցիալական շփում' },
  { pattern: 'sala abarrotada', baseEs: 'sala abarrotada', hy: 'մարդաշատ սենյակ' },
  { pattern: 'horas sociales', baseEs: 'horas sociales', hy: 'սոցիալական շփման ժամեր' },
  { pattern: 'protegiendo su foco', baseEs: 'protegiendo su foco', hy: 'պահպանելով իրենց կենտրոնացումը' },
  { pattern: 'sentir vivos', baseEs: 'sentir vivos', hy: 'զգալ, որ իսկապես ապրում են' },
  { pattern: 'en lugar de', baseEs: 'en lugar de', hy: 'փոխարեն' },
  { pattern: 'disfruta de', baseEs: 'disfruta de', hy: 'վայելիր' },
  { pattern: 'estar solas', baseEs: 'estar a solas', hy: 'մենակ մնալ' },
  { pattern: 'estar solo', baseEs: 'estar solo', hy: 'մենակ մնալ' },
  { pattern: 'equivale a', baseEs: 'equivaler a', hy: 'համարժեք է' },
  { pattern: 'inteligentes', baseEs: 'inteligente', hy: 'խելացի' },
  { pattern: 'tímidas', baseEs: 'tímido / tímida', hy: 'ամաչկոտ' },
  { pattern: 'programados', baseEs: 'programado', hy: 'ծրագրավորված' },
  { pattern: 'cerebros', baseEs: 'cerebro', hy: 'ուղեղ' },
  { pattern: 'cerebro', baseEs: 'cerebro', hy: 'ուղեղ' },
  { pattern: 'psicólogos', baseEs: 'psicólogo', hy: 'հոգեբաններ' },
  { pattern: 'recompensa', baseEs: 'recompensa', hy: 'պարգևատրում, հաճույք' },
  { pattern: 'patrones', baseEs: 'patrón', hy: 'օրինաչափություններ' },
  { pattern: 'rompecabezas', baseEs: 'rompecabezas', hy: 'գլուխկոտրուկներ' },
  { pattern: 'concentrarse', baseEs: 'concentrarse', hy: 'կենտրոնանալ' },
  { pattern: 'distracciones', baseEs: 'distracción', hy: 'ուշադրությունը շեղող գործոններ' },
  { pattern: 'ruido', baseEs: 'ruido', hy: 'աղմուկ' },
  { pattern: 'asociales', baseEs: 'asocial', hy: 'անշփվող, ասոցիալ' },
  { pattern: 'tortura', baseEs: 'tortura', hy: 'տանջանք' },
  { pattern: 'evitando', baseEs: 'evitar', hy: 'խուսափել' },
  { pattern: 'estímulos', baseEs: 'estímulo', hy: 'արտաքին ազդակներ' },
  { pattern: 'protege', baseEs: 'proteger', hy: 'պաշտպանիր, պահպանիր' },
  { pattern: 'descansos', baseEs: 'descanso', hy: 'հանգստի ընդմիջումներ' },
  { pattern: 'retos', baseEs: 'reto', hy: 'մարտահրավերներ' },
  { pattern: 'quedadas', baseEs: 'quedada', hy: 'հանդիպումներ' },
  { pattern: 'brillantes', baseEs: 'brillante', hy: 'փայլուն' },
];

interface TextToken {
  text: string;
  term?: KeyTermMatch;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const COMBINED_REGEX = new RegExp(
  `(${TRANSCRIPT_KEY_TERMS.map((t) => escapeRegExp(t.pattern)).join('|')})`,
  'gi'
);

const TERM_LOOKUP = new Map<string, KeyTermMatch>(
  TRANSCRIPT_KEY_TERMS.map((t) => [t.pattern.toLowerCase(), t])
);

function tokenizeSentence(sentence: string): TextToken[] {
  const parts = sentence.split(COMBINED_REGEX);
  const tokens: TextToken[] = [];
  for (const part of parts) {
    if (!part) continue;
    const match = TERM_LOOKUP.get(part.toLowerCase());
    if (match) {
      tokens.push({ text: part, term: match });
    } else {
      tokens.push({ text: part });
    }
  }
  return tokens;
}

interface TranscriptHighlightedLineProps {
  es: string;
  isActive?: boolean;
  onWordSelect?: () => void;
  textClassName?: string;
}

export const TranscriptHighlightedLine: React.FC<TranscriptHighlightedLineProps> = ({
  es,
  isActive = false,
  onWordSelect,
  textClassName = '',
}) => {
  const [selectedWord, setSelectedWord] = useState<{ text: string; hy: string } | null>(null);
  const tokens = useMemo(() => tokenizeSentence(es), [es]);

  const handleTermClick = (e: React.MouseEvent, text: string, term: KeyTermMatch) => {
    e.stopPropagation();
    onWordSelect?.();
    setSelectedWord((prev) => (prev && prev.text.toLowerCase() === text.toLowerCase() ? null : { text, hy: term.hy }));
  };

  return (
    <div className="space-y-1.5">
      <p
        className={`leading-[1.7] ${
          isActive ? 'text-[#3E0D19] font-semibold' : 'text-[#1E1014]'
        } ${textClassName}`}
      >
        {tokens.map((tok, idx) => {
          if (!tok.term) {
            return <React.Fragment key={idx}>{tok.text}</React.Fragment>;
          }
          const isChosen = selectedWord?.text.toLowerCase() === tok.text.toLowerCase();
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => handleTermClick(e, tok.text, tok.term!)}
              title="Haz clic para ver la traducción de esta expresión clave"
              className={`inline font-semibold rounded px-1 py-0.5 transition-colors underline decoration-2 underline-offset-4 ${
                isChosen
                  ? 'bg-[#6E1A2E] text-[#FAF6F0] decoration-[#D8B46E]'
                  : 'bg-[#F5EBD6] text-[#591424] decoration-[#C49645] hover:bg-[#EEDEC0] hover:text-[#3E0D19]'
              }`}
            >
              {tok.text}
            </button>
          );
        })}
      </p>

      {selectedWord && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-[#C49645] bg-[#FFFDF8] px-3 py-1.5 text-sm shadow-xs"
        >
          <span className="font-semibold text-[#3E0D19]">«{selectedWord.text}»</span>
          <span className="text-[#8A6222]" aria-hidden="true">→</span>
          <span className="font-armenian text-[#591424] font-medium">{selectedWord.hy}</span>
          <button
            type="button"
            onClick={() => speakSpanish(selectedWord.text)}
            title="Escuchar pronunciación"
            className="p-1 rounded text-[#6E1A2E] hover:bg-[#F7EFE0]"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setSelectedWord(null)}
            aria-label="Cerrar traducción de palabra"
            className="p-1 rounded text-[#6B5459] hover:bg-[#F2EAE0]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
