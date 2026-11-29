import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, Pause, Play, Search, Volume2 } from 'lucide-react';
import { TRANSCRIPT_SEGMENTS } from './dataTranscript';
import { TranslatableText, useTranslationContext } from './TranslatableText';
import { TranscriptHighlightedLine } from './TranscriptHighlightedLine';
import { speakSpanish, stopSpeaking } from './speech';

interface SectionTranscriptProps {
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
}

export const SectionTranscript: React.FC<SectionTranscriptProps> = ({
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [query, setQuery] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isReadingAll, setIsReadingAll] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.95);
  const { showAllTranslations, globalEpoch } = useTranslationContext();
  const [openLines, setOpenLines] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const next: Record<number, boolean> = {};
    TRANSCRIPT_SEGMENTS.forEach((seg) => {
      next[seg.id] = showAllTranslations;
    });
    setOpenLines(next);
  }, [showAllTranslations, globalEpoch]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRANSCRIPT_SEGMENTS.filter((seg) => {
      if (onlyBookmarks && !bookmarkedIds.includes(seg.id)) return false;
      if (!q) return true;
      return seg.es.toLowerCase().includes(q) || seg.hy.toLowerCase().includes(q);
    });
  }, [query, onlyBookmarks, bookmarkedIds]);

  const speakSequential = (index: number) => {
    if (index >= filtered.length) {
      setIsReadingAll(false);
      setPlayingId(null);
      return;
    }
    const seg = filtered[index];
    setPlayingId(seg.id);
    speakSpanish(seg.es, {
      rate: speechRate,
      onEnd: () => {
        speakSequential(index + 1);
      },
      onError: () => {
        setIsReadingAll(false);
        setPlayingId(null);
      },
    });
  };

  const handleToggleReadAll = () => {
    if (isReadingAll) {
      stopSpeaking();
      setIsReadingAll(false);
      setPlayingId(null);
    } else if (filtered.length > 0) {
      setIsReadingAll(true);
      speakSequential(0);
    }
  };

  const handlePlaySingle = (id: number, text: string) => {
    setIsReadingAll(false);
    if (playingId === id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    setPlayingId(id);
    speakSpanish(text, {
      rate: speechRate,
      onEnd: () => setPlayingId(null),
      onError: () => setPlayingId(null),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4D6C5] pb-5">
        <div className="space-y-1.5">
          <div className="text-xs text-[#8A6222] flex items-center gap-2">
            <span>28 fragmentos completos</span>
            <span aria-hidden="true">·</span>
            <span>0:00 – 1:07</span>
            <span aria-hidden="true">·</span>
            <span>{bookmarkedIds.length} marcadores guardados</span>
          </div>
          <TranslatableText
            as="h2"
            es="Transcripción completa del vídeo"
            hy="Տեսանյութի ամբողջական սղագրություն"
            esClassName="font-serif text-2xl sm:text-3xl text-[#3E0D19]"
          />
          <TranslatableText
            es="Pulsa cualquier palabra resaltada para ver su traducción individual o haz clic en la frase para abrir y cerrar la traducción completa al armenio."
            hy="Սեղմիր ցանկացած ընդգծված բառի վրա՝ դրա առանձին թարգմանությունը տեսնելու համար, կամ սեղմիր նախադասության վրա՝ ամբողջական հայերեն թարգմանությունը բացելու և փակելու համար։"
            esClassName="text-sm text-[#4E393E]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleReadAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6E1A2E] text-[#FAF6F0] text-sm font-medium hover:bg-[#591424] transition-colors whitespace-nowrap"
          >
            {isReadingAll ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isReadingAll ? 'Detener lectura' : 'Escuchar todo (voz ES)'}</span>
          </button>

          <select
            value={speechRate}
            onChange={(e) => setSpeechRate(Number(e.target.value))}
            aria-label="Velocidad de lectura"
            className="px-3 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#3E0D19] font-mono tabular-nums"
          >
            <option value={0.75}>0.75x</option>
            <option value={0.95}>1.0x</option>
            <option value={1.15}>1.15x</option>
          </select>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8A6222] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar palabra o frase en español..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E4D6C5] bg-[#FCF9F4] text-sm text-[#241418] placeholder:text-[#8E7A7F]"
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg self-start">
          <button
            type="button"
            onClick={() => setOnlyBookmarks(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              !onlyBookmarks ? 'bg-[#FCF9F4] text-[#3E0D19] font-semibold' : 'text-[#591424]'
            }`}
          >
            Todos ({TRANSCRIPT_SEGMENTS.length})
          </button>
          <button
            type="button"
            onClick={() => setOnlyBookmarks(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              onlyBookmarks ? 'bg-[#FCF9F4] text-[#3E0D19] font-semibold' : 'text-[#591424]'
            }`}
          >
            Destacados ({bookmarkedIds.length})
          </button>
        </div>
      </div>

      {/* Transcript Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-10 text-center">
          <TranslatableText
            es="No se encontraron fragmentos con ese filtro."
            hy="Այդ որոնմամբ ոչ մի հատված չի գտնվել։"
            esClassName="text-sm text-[#6B5459] text-center"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] divide-y divide-[#E4D6C5]/75">
          {filtered.map((seg) => {
            const isPlaying = playingId === seg.id;
            const isBookmarked = bookmarkedIds.includes(seg.id);
            const isLineOpen = Boolean(openLines[seg.id]);

            return (
              <div
                key={seg.id}
                onClick={() =>
                  setOpenLines((prev) => ({ ...prev, [seg.id]: !prev[seg.id] }))
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenLines((prev) => ({ ...prev, [seg.id]: !prev[seg.id] }));
                  }
                }}
                className={`p-4 sm:p-5 flex items-start gap-4 transition-colors cursor-pointer ${
                  isPlaying ? 'bg-[#F7EFE0]' : 'hover:bg-[#FAF6F0]/80'
                }`}
              >
                <div className="font-mono text-xs text-[#8A6222] tabular-nums pt-1.5 w-12 shrink-0">
                  ({seg.timeLabel})
                </div>

                <div className="flex-1 min-w-0">
                  <TranscriptHighlightedLine
                    es={seg.es}
                    isActive={isPlaying}
                    textClassName="text-[1.06rem]"
                  />
                  {isLineOpen && (
                    <p className="font-armenian mt-2.5 text-[1rem] leading-[1.7] text-[#4A101E] bg-[#F8F1E3] border border-[#DFCEB8] rounded-lg px-4 py-2.5">
                      {seg.hy}
                    </p>
                  )}
                </div>

                <div
                  className="flex items-center gap-1.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => handlePlaySingle(seg.id, seg.es)}
                    title="Escuchar pronunciación en español"
                    className={`p-2 rounded-lg border transition-colors ${
                      isPlaying
                        ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                        : 'border-[#E4D6C5] text-[#591424] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(seg.id)}
                    title="Marcar frase para repasar en clase"
                    className={`p-2 rounded-lg border transition-colors ${
                      isBookmarked
                        ? 'bg-[#A87A30] text-[#FAF6F0] border-[#A87A30]'
                        : 'border-[#E4D6C5] text-[#6B5459] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
