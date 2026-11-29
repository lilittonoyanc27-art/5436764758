import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  Search,
  Volume2,
} from 'lucide-react';
import { VOCABULARY_ITEMS } from './dataVocabulary';
import { TranslatableText } from './TranslatableText';
import { speakSpanish } from './speech';

interface SectionVocabularyProps {
  learnedIds: string[];
  onToggleLearned: (id: string) => void;
}

export const SectionVocabulary: React.FC<SectionVocabularyProps> = ({
  learnedIds,
  onToggleLearned,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'learned'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'flashcards'>('grid');
  const [flashIndex, setFlashIndex] = useState(0);
  const [flashRevealed, setFlashRevealed] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCABULARY_ITEMS.filter((item) => {
      const isLearned = learnedIds.includes(item.id);
      if (filter === 'learned' && !isLearned) return false;
      if (filter === 'pending' && isLearned) return false;
      if (!q) return true;
      return (
        item.es.toLowerCase().includes(q) ||
        item.hy.toLowerCase().includes(q) ||
        item.definition.es.toLowerCase().includes(q)
      );
    });
  }, [search, filter, learnedIds]);

  const currentFlashcard = filtered[flashIndex] ?? filtered[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4D6C5] pb-5">
        <div className="space-y-1.5">
          <div className="text-xs text-[#8A6222] flex items-center gap-2 tabular-nums">
            <span>{VOCABULARY_ITEMS.length} expresiones clave</span>
            <span aria-hidden="true">·</span>
            <span>Aprendidas: {learnedIds.length} / {VOCABULARY_ITEMS.length}</span>
          </div>
          <TranslatableText
            as="h2"
            es="Vocabulario interactivo"
            hy="Ինտերակտիվ բառարան"
            esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
          />
          <TranslatableText
            es="Pulsa cada término, definición o ejemplo para ver la traducción al armenio. Escucha la pronunciación y marca las palabras que ya dominas."
            hy="Սեղմիր յուրաքանչյուր բառի, սահմանման կամ օրինակի վրա՝ հայերեն թարգմանությունը տեսնելու համար։ Լսիր արտասանությունը և նշիր արդեն յուրացված բառերը։"
            esClassName="text-sm text-[#6B5459]"
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg self-start">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              viewMode === 'grid' ? 'bg-[#6E1A2E] text-[#FAF6F0]' : 'text-[#591424]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Tarjetas</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('flashcards');
              setFlashIndex(0);
              setFlashRevealed(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'flashcards' ? 'bg-[#6E1A2E] text-[#FAF6F0]' : 'text-[#591424]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Repaso rápido</span>
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8A6222] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setFlashIndex(0);
            }}
            placeholder="Buscar término en español..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#241418] placeholder:text-[#8E7A7F]"
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg self-start">
          {(
            [
              { id: 'all', label: `Todas (${VOCABULARY_ITEMS.length})` },
              { id: 'pending', label: `Pendientes (${VOCABULARY_ITEMS.length - learnedIds.length})` },
              { id: 'learned', label: `Aprendidas (${learnedIds.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setFlashIndex(0);
                setFlashRevealed(false);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filter === tab.id ? 'bg-[#FCF9F4] text-[#3E0D19] font-semibold' : 'text-[#591424]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-12 text-center">
          <TranslatableText
            es="No hay tarjetas en esta categoría por ahora."
            hy="Այս բաժնում այժմ քարտեր չկան։"
            esClassName="text-sm text-[#6B5459] text-center"
          />
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const isLearned = learnedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`rounded-xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                  isLearned
                    ? 'border-[#C49645] bg-[#FCF9F4]'
                    : 'border-[#E4D6C5] bg-[#FCF9F4]'
                }`}
              >
                <div className="space-y-4">
                  {/* Top row: Category text + Audio */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <TranslatableText
                        inline
                        es={item.category}
                        hy={item.categoryHy}
                        esClassName="text-xs text-[#8A6222]"
                      />
                      <TranslatableText
                        as="h3"
                        es={item.es}
                        hy={item.hy}
                        esClassName="font-serif text-xl sm:text-2xl font-semibold text-[#3E0D19]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.es)}
                      title="Escuchar pronunciación"
                      className="p-2.5 rounded-lg border border-[#E4D6C5] text-[#6E1A2E] hover:bg-[#F7EFE0] transition-colors shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Definition */}
                  <div className="pt-2 border-t border-[#E4D6C5]/70">
                    <TranslatableText
                      es={item.definition.es}
                      hy={item.definition.hy}
                      esClassName="text-sm text-[#422B30] leading-relaxed"
                    />
                  </div>

                  {/* 2 Examples */}
                  <div className="space-y-2.5 pt-2 border-t border-[#E4D6C5]/70">
                    <TranslatableText
                      inline
                      es="Ejemplos en contexto"
                      hy="Օրինակներ համատեքստում"
                      esClassName="text-xs font-semibold text-[#8A6222]"
                    />
                    {item.examples.map((ex, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <button
                          type="button"
                          onClick={() => speakSpanish(ex.es)}
                          title="Escuchar ejemplo"
                          className="mt-0.5 p-1 text-[#8A6222] hover:text-[#6E1A2E] shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <TranslatableText
                          es={ex.es}
                          hy={ex.hy}
                          esClassName="text-sm text-[#241418] italic leading-relaxed"
                          className="flex-1"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Synonyms & Antonyms */}
                  {(item.synonyms.length > 0 || item.antonyms.length > 0) && (
                    <div className="pt-2 border-t border-[#E4D6C5]/70 text-xs text-[#6B5459] space-y-1">
                      {item.synonyms.length > 0 && (
                        <p>
                          <span className="font-semibold text-[#3E0D19]">Sinónimos:</span>{' '}
                          {item.synonyms.join(' · ')}
                        </p>
                      )}
                      {item.antonyms.length > 0 && (
                        <p>
                          <span className="font-semibold text-[#3E0D19]">Antónimos:</span>{' '}
                          {item.antonyms.join(' · ')}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Action */}
                <div className="pt-3 border-t border-[#E4D6C5]/70 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#8E7A7F]">
                    {isLearned ? 'Dominada' : 'En estudio'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleLearned(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      isLearned
                        ? 'bg-[#6E1A2E] text-[#FAF6F0] hover:bg-[#591424]'
                        : 'border border-[#C49645] text-[#591424] hover:bg-[#F7EFE0]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Aprendido</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        currentFlashcard && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="flex items-center justify-between text-xs text-[#8A6222] tabular-nums">
              <span>
                Tarjeta {flashIndex + 1} de {filtered.length}
              </span>
              <span>{currentFlashcard.category}</span>
            </div>

            <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-7 sm:p-10 text-center space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-4xl text-[#3E0D19]">
                  {currentFlashcard.es}
                </h3>
                <button
                  type="button"
                  onClick={() => speakSpanish(currentFlashcard.es)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E4D6C5] text-xs font-medium text-[#591424] hover:bg-[#F7EFE0]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Escuchar pronunciación</span>
                </button>
              </div>

              {flashRevealed ? (
                <div className="space-y-4 pt-5 border-t border-[#E4D6C5] text-left">
                  <p className="font-armenian text-xl text-center text-[#6E1A2E] font-semibold">
                    {currentFlashcard.hy}
                  </p>
                  <TranslatableText
                    es={currentFlashcard.definition.es}
                    hy={currentFlashcard.definition.hy}
                    esClassName="text-sm text-[#422B30] text-center"
                  />
                  <div className="pt-2 space-y-2">
                    {currentFlashcard.examples.map((ex, i) => (
                      <TranslatableText
                        key={i}
                        es={ex.es}
                        hy={ex.hy}
                        esClassName="text-sm italic text-[#241418]"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlashRevealed(true)}
                  className="px-5 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-medium hover:bg-[#591424] transition-colors"
                >
                  Mostrar traducción y ejemplos
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setFlashIndex((i) => (i - 1 + filtered.length) % filtered.length);
                  setFlashRevealed(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#3E0D19] hover:bg-[#F2EAE0]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleLearned(currentFlashcard.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  learnedIds.includes(currentFlashcard.id)
                    ? 'bg-[#6E1A2E] text-[#FAF6F0]'
                    : 'border border-[#C49645] text-[#591424] hover:bg-[#F7EFE0]'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>Aprendido</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFlashIndex((i) => (i + 1) % filtered.length);
                  setFlashRevealed(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#3E0D19] hover:bg-[#F2EAE0]"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
