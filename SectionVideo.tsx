import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  Repeat,
  Upload,
  Volume2,
  VolumeX,
  AlertCircle,
  Film,
  X,
} from 'lucide-react';
import {
  APP_IMAGES,
  INSTAGRAM_REEL_EMBED_URL,
  INSTAGRAM_REEL_URL,
  TRANSCRIPT_SEGMENTS,
} from './dataTranscript';
import { ImageWithFallback, TranslatableText, useTranslationContext } from './TranslatableText';
import { TranscriptHighlightedLine } from './TranscriptHighlightedLine';
import { speakSpanish, stopSpeaking } from './speech';

interface SectionVideoProps {
  localVideoUrl: string | null;
  localVideoName: string | null;
  onUploadLocalVideo: (file: File) => void;
  onClearLocalVideo: () => void;
}

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

export const SectionVideo: React.FC<SectionVideoProps> = ({
  localVideoUrl,
  localVideoName,
  onUploadLocalVideo,
  onClearLocalVideo,
}) => {
  const [sourceMode, setSourceMode] = useState<'instagram' | 'local'>(
    localVideoUrl ? 'local' : 'instagram'
  );
  const [embedMode, setEmbedMode] = useState<'iframe' | 'official'>('iframe');
  const [videoError, setVideoError] = useState<string | null>(null);

  // Local MP4 player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lineRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(73);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [repeatSegmentId, setRepeatSegmentId] = useState<number | null>(null);
  const [playOnceSegmentEnd, setPlayOnceSegmentEnd] = useState<number | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [expandTranscript, setExpandTranscript] = useState(false);

  // Per-line open Armenian translations (synced with global toggle)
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
    if (localVideoUrl) {
      setSourceMode('local');
      setVideoError(null);
    }
  }, [localVideoUrl]);

  // Load Instagram official embed.js when using the blockquote fallback
  useEffect(() => {
    if (sourceMode !== 'instagram' || embedMode !== 'official') return;

    const processEmbed = () => {
      try {
        window.instgrm?.Embeds?.process();
      } catch {
        // Ignore third-party script processing issues
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]'
    );
    if (existing) {
      processEmbed();
    } else {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.onload = processEmbed;
      document.body.appendChild(script);
    }
  }, [sourceMode, embedMode]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const activeSegment =
    sourceMode === 'local' && localVideoUrl
      ? TRANSCRIPT_SEGMENTS.find(
          (seg) => currentTime >= seg.startSec && currentTime < seg.endSec
        ) ?? null
      : null;

  useEffect(() => {
    if (!autoScroll || !activeSegment) return;
    const node = lineRefs.current[activeSegment.id];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeSegment?.id, autoScroll]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setVideoError('Selecciona un archivo de vídeo MP4 válido.');
      return;
    }
    setVideoError(null);
    onUploadLocalVideo(file);
    setSourceMode('local');
    e.target.value = '';
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setPlayOnceSegmentEnd(null);
    if (video.paused) {
      video.play().catch(() => {
        setVideoError('No se pudo iniciar la reproducción del archivo de vídeo.');
      });
    } else {
      video.pause();
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    setCurrentTime(t);

    if (repeatSegmentId !== null) {
      const seg = TRANSCRIPT_SEGMENTS.find((s) => s.id === repeatSegmentId);
      if (seg && t >= seg.endSec) {
        video.currentTime = seg.startSec;
        if (video.paused) {
          video.play().catch(() => {});
        }
        return;
      }
    }

    if (playOnceSegmentEnd !== null && t >= playOnceSegmentEnd) {
      video.pause();
      setPlayOnceSegmentEnd(null);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
    setCurrentTime(val);
    setPlayOnceSegmentEnd(null);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleFullscreen = () => {
    const target = playerWrapperRef.current || videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  const handleSentenceClick = (segId: number) => {
    if (sourceMode === 'local' && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setOpenLines((prev) => ({ ...prev, [segId]: !prev[segId] }));
  };

  const handlePlaySegment = (e: React.MouseEvent, segId: number) => {
    e.stopPropagation();
    const seg = TRANSCRIPT_SEGMENTS.find((s) => s.id === segId);
    if (!seg) return;

    if (sourceMode === 'local' && localVideoUrl && videoRef.current) {
      stopSpeaking();
      setSpeakingId(null);
      videoRef.current.currentTime = seg.startSec;
      setPlayOnceSegmentEnd(repeatSegmentId === seg.id ? null : seg.endSec);
      videoRef.current.play().catch(() => {
        setVideoError('No se pudo reproducir este fragmento del vídeo local.');
      });
    } else {
      if (speakingId === seg.id) {
        stopSpeaking();
        setSpeakingId(null);
      } else {
        setSpeakingId(seg.id);
        speakSpanish(seg.es, {
          rate: 0.94,
          onEnd: () => setSpeakingId(null),
          onError: () => setSpeakingId(null),
        });
      }
    }
  };

  const toggleRepeatSegment = (e: React.MouseEvent, segId: number) => {
    e.stopPropagation();
    if (repeatSegmentId === segId) {
      setRepeatSegmentId(null);
    } else {
      setRepeatSegmentId(segId);
      const seg = TRANSCRIPT_SEGMENTS.find((s) => s.id === segId);
      if (seg && videoRef.current) {
        setPlayOnceSegmentEnd(null);
        videoRef.current.currentTime = seg.startSec;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Compact Editorial Header Banner */}
      <div className="relative overflow-hidden rounded-xl border border-[#E4D6C5] bg-[#3E0D19] text-[#FAF6F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-center gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E7CB91]">
              <span>Nivel B1–B2</span>
              <span aria-hidden="true">·</span>
              <span>Psicología y pensamiento</span>
              <span aria-hidden="true">·</span>
              <span>Vídeo integrado en la plataforma</span>
            </div>
            <TranslatableText
              as="h2"
              es="La inteligencia y la soledad — El poder de estar solo"
              hy="Ինտելեկտը և մենակությունը — Մենակ մնալու ուժը"
              darkSurface
              esClassName="font-serif text-2xl sm:text-3xl leading-tight text-[#FAF6F0]"
            />
            <TranslatableText
              as="p"
              es="Mira el vídeo directamente aquí abajo y haz clic en cualquier frase española para desplegar su traducción al armenio."
              hy="Դիտիր տեսանյութը հենց այստեղ ներքևում և սեղմիր ցանկացած իսպաներեն նախադասության վրա՝ հայերեն թարգմանությունը բացելու համար։"
              darkSurface
              esClassName="text-sm text-[#F2EAE0]/90 leading-relaxed max-w-2xl"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="lg:col-span-4 relative min-h-[150px] lg:min-h-full">
            <ImageWithFallback
              src={APP_IMAGES.hero}
              alt="Estudio sereno sobre la cognición introspectiva"
              fallbackTitle="Cognición introspectiva"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E0D19]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#3E0D19] lg:via-[#3E0D19]/20 lg:to-transparent" />
          </div>
        </div>
      </div>

      {/* Mode Switch Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D6C5] pb-4">
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EAE0] rounded-lg">
          <button
            type="button"
            onClick={() => setSourceMode('instagram')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              sourceMode === 'instagram'
                ? 'bg-[#6E1A2E] text-[#FAF6F0]'
                : 'text-[#591424] hover:text-[#241418]'
            }`}
          >
            Vídeo integrado (Instagram)
          </button>
          <button
            type="button"
            onClick={() => setSourceMode('local')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              sourceMode === 'local'
                ? 'bg-[#6E1A2E] text-[#FAF6F0]'
                : 'text-[#591424] hover:text-[#241418]'
            }`}
          >
            Reproductor MP4 sincronizado
          </button>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#C49645] bg-[#FCF9F4] text-[#591424] text-xs sm:text-sm font-medium hover:bg-[#F7EFE0] transition-colors shrink-0"
        >
          <Upload className="w-4 h-4 text-[#8A6222]" />
          <span>Cargar MP4 local</span>
        </button>
      </div>

      {/* Two-Column Video + Interactive Transcript Stage */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Player Column */}
        <div className="xl:col-span-6 space-y-4">
          {sourceMode === 'instagram' ? (
            <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <TranslatableText
                  es="Vídeo integrado en la clase"
                  hy="Դասի մեջ ներդրված տեսանյութ"
                  esClassName="font-serif text-lg font-semibold text-[#3E0D19]"
                />
                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setEmbedMode('iframe')}
                    className={`px-2.5 py-1.5 rounded-md transition-colors ${
                      embedMode === 'iframe'
                        ? 'bg-[#FCF9F4] text-[#3E0D19] font-semibold'
                        : 'text-[#591424]'
                    }`}
                  >
                    Reproductor directo
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmbedMode('official')}
                    className={`px-2.5 py-1.5 rounded-md transition-colors ${
                      embedMode === 'official'
                        ? 'bg-[#FCF9F4] text-[#3E0D19] font-semibold'
                        : 'text-[#591424]'
                    }`}
                  >
                    Embed alternativo
                  </button>
                </div>
              </div>

              <div className="w-full max-w-[420px] mx-auto rounded-xl border border-[#E4D6C5] bg-white overflow-visible">
                {embedMode === 'iframe' ? (
                  <iframe
                    src={INSTAGRAM_REEL_EMBED_URL}
                    title="La inteligencia y la soledad — Vídeo original de Instagram"
                    className="w-full h-[760px] sm:h-[800px] border-0 rounded-xl bg-white block"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    scrolling="auto"
                  />
                ) : (
                  <blockquote
                    className="instagram-media w-full bg-white rounded-xl"
                    data-instgrm-permalink="https://www.instagram.com/reel/De7aKLfhSDh/"
                    data-instgrm-version="14"
                    style={{ margin: 0, maxWidth: '100%', width: '100%', minHeight: 740 }}
                  >
                    <div className="p-6 text-center space-y-3">
                      <Film className="w-8 h-8 mx-auto text-[#8A6222]" />
                      <TranslatableText
                        es="Cargando el reproductor integrado de Instagram..."
                        hy="Բեռնվում է Instagram-ի ներդրված նվագարկիչը..."
                        esClassName="text-sm text-[#591424] text-center"
                      />
                    </div>
                  </blockquote>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#4E393E]">
                <TranslatableText
                  inline
                  es="¿Deseas subtítulos sincronizados y velocidad lenta? Carga el MP4 local."
                  hy="Ուզո՞ւմ ես համաժամեցված ենթագրեր և դանդաղ արագություն։ Վերբեռնիր տեղական MP4 ֆայլը։"
                  esClassName="text-xs text-[#4E393E]"
                />
                <a
                  href={INSTAGRAM_REEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6222] hover:text-[#3E0D19] underline underline-offset-2 whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Ver vídeo original</span>
                </a>
              </div>
            </div>
          ) : (
            <div
              ref={playerWrapperRef}
              className="rounded-xl border border-[#E4D6C5] bg-[#290810] text-[#FAF6F0] p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <TranslatableText
                    es="Reproductor local MP4"
                    hy="Տեղական MP4 նվագարկիչ"
                    darkSurface
                    esClassName="font-serif text-lg font-semibold text-[#FAF6F0]"
                  />
                  {localVideoName && (
                    <p className="text-xs text-[#E7CB91] truncate mt-0.5">{localVideoName}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-md border border-[#D8B46E]/40 text-xs text-[#FAF6F0] hover:bg-[#3E0D19] transition-colors whitespace-nowrap"
                  >
                    Cambiar MP4
                  </button>
                  {localVideoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearLocalVideo();
                        setIsPlaying(false);
                        setRepeatSegmentId(null);
                      }}
                      aria-label="Quitar vídeo local"
                      className="p-1.5 rounded-md border border-[#D8B46E]/30 text-[#E7CB91] hover:bg-[#3E0D19]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {videoError && (
                <div className="rounded-lg border border-[#D8B46E]/50 bg-[#591424] p-3 flex items-start gap-2.5 text-xs text-[#FAF6F0]">
                  <AlertCircle className="w-4 h-4 text-[#D8B46E] shrink-0 mt-0.5" />
                  <TranslatableText
                    es={videoError}
                    hy="Տեղական տեսանյութի նվագարկման սխալ տեղի ունեցավ։ Խնդրում ենք ստուգել MP4 ֆայլը։"
                    darkSurface
                  />
                </div>
              )}

              {!localVideoUrl ? (
                <div className="rounded-lg border border-dashed border-[#D8B46E]/45 bg-[#3E0D19]/70 p-8 text-center space-y-4">
                  <Film className="w-10 h-10 mx-auto text-[#D8B46E]" />
                  <TranslatableText
                    es="Carga el archivo MP4 del vídeo original para activar todos los controles sincronizados: subtítulos automáticos, velocidad, repetición de frases y pausa al hacer clic."
                    hy="Վերբեռնիր բնօրինակ տեսանյութի MP4 ֆայլը՝ բոլոր համաժամեցված հնարավորություններն ակտիվացնելու համար՝ ավտոմատ ենթագրեր, արագություն, նախադասության կրկնություն և սեղմումով դադար։"
                    darkSurface
                    esClassName="text-sm text-[#F2EAE0] text-center leading-relaxed"
                  />
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C49645] text-[#290810] text-sm font-semibold hover:bg-[#D8B46E] transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Seleccionar archivo MP4</span>
                    </button>
                    <a
                      href={INSTAGRAM_REEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D8B46E]/50 text-[#FAF6F0] text-sm hover:bg-[#591424] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Ver en Instagram</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative rounded-lg overflow-hidden bg-black aspect-[9/14] max-h-[500px] mx-auto flex items-center justify-center">
                    <video
                      ref={videoRef}
                      src={localVideoUrl}
                      className="w-full h-full object-contain"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onTimeUpdate={handleTimeUpdate}
                      onLoadedMetadata={() => {
                        if (videoRef.current) {
                          setDuration(videoRef.current.duration || 73);
                          videoRef.current.playbackRate = playbackRate;
                          videoRef.current.volume = volume;
                        }
                      }}
                      onError={() =>
                        setVideoError(
                          'No se pudo cargar este vídeo. Asegúrate de que el archivo sea un MP4 compatible.'
                        )
                      }
                    />

                    {/* Synchronized Subtitle Overlay */}
                    {activeSegment && (
                      <div className="absolute bottom-3 inset-x-3 rounded-lg bg-[#290810]/88 backdrop-blur-sm border border-[#D8B46E]/40 px-3.5 py-2.5 text-center">
                        <p className="text-sm sm:text-base font-medium text-[#FAF6F0] leading-snug">
                          {activeSegment.es}
                        </p>
                        {openLines[activeSegment.id] && (
                          <p className="font-armenian text-xs sm:text-sm text-[#EED5A0] mt-1">
                            {activeSegment.hy}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Custom Player Controls */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#E7CB91] tabular-nums w-10">
                        {formatTime(currentTime)}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={duration || 73}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        aria-label="Línea de tiempo del vídeo"
                        className="flex-1 accent-[#C49645] cursor-pointer"
                      />
                      <span className="font-mono text-xs text-[#E7CB91] tabular-nums w-10 text-right">
                        {formatTime(duration)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={togglePlay}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C49645] text-[#290810] text-xs font-semibold hover:bg-[#D8B46E] transition-colors whitespace-nowrap"
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                          className="p-2 rounded-lg bg-[#3E0D19] text-[#FAF6F0] hover:bg-[#591424]"
                        >
                          {isMuted || volume === 0 ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>

                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={handleVolumeChange}
                          aria-label="Volumen"
                          className="w-20 accent-[#C49645] cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {[0.75, 1, 1.25, 1.5].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => handleRateChange(r)}
                            className={`px-2 py-1 rounded text-xs font-mono tabular-nums transition-colors ${
                              playbackRate === r
                                ? 'bg-[#C49645] text-[#290810] font-semibold'
                                : 'bg-[#3E0D19] text-[#F2EAE0] hover:bg-[#591424]'
                            }`}
                          >
                            {r}x
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={handleFullscreen}
                          aria-label="Pantalla completa"
                          className="p-2 rounded-lg bg-[#3E0D19] text-[#FAF6F0] hover:bg-[#591424]"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E7CB91] pt-1 border-t border-[#591424]">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoScroll}
                          onChange={(e) => setAutoScroll(e.target.checked)}
                          className="accent-[#C49645]"
                        />
                        <span>Desplazamiento automático</span>
                      </label>
                      {repeatSegmentId !== null && (
                        <button
                          type="button"
                          onClick={() => setRepeatSegmentId(null)}
                          className="text-[#FAF6F0] underline underline-offset-2"
                        >
                          Detener repetición de frase #{repeatSegmentId}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Synchronized Interactive Transcript Column */}
        <div className="xl:col-span-6 rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E4D6C5] bg-[#F2EAE0]/65 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <TranslatableText
                es="Transcripción interactiva del vídeo"
                hy="Տեսանյութի ինտերակտիվ սղագրություն"
                esClassName="font-serif text-lg font-semibold text-[#3E0D19]"
              />
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#8A6222] tabular-nums">
                  0:00 – 1:07
                </span>
                <button
                  type="button"
                  onClick={() => setExpandTranscript((v) => !v)}
                  className="px-2.5 py-1 rounded-md border border-[#D8B46E] bg-[#FCF9F4] text-xs font-medium text-[#591424] hover:bg-[#F7EFE0]"
                >
                  {expandTranscript ? 'Vista compacta' : 'Ver texto completo'}
                </button>
              </div>
            </div>
            <TranslatableText
              es="Las expresiones clave del vídeo aparecen resaltadas: pulsa una palabra resaltada para traducirla o pulsa la frase para ver la traducción completa."
              hy="Տեսանյութի առանցքային արտահայտությունները նշված են գույնով․ սեղմիր ընդգծված բառի վրա՝ այն թարգմանելու համար, կամ սեղմիր նախադասության վրա՝ ամբողջական թարգմանությունը տեսնելու համար։"
              esClassName="text-xs text-[#4E393E] leading-relaxed"
            />
          </div>

          <div
            className={`divide-y divide-[#E4D6C5]/75 ${
              expandTranscript ? '' : 'max-h-[780px] overflow-y-auto'
            }`}
          >
            {TRANSCRIPT_SEGMENTS.map((seg) => {
              const isActive = activeSegment?.id === seg.id;
              const isRepeating = repeatSegmentId === seg.id;
              const isLineOpen = Boolean(openLines[seg.id]);

              return (
                <div
                  key={seg.id}
                  ref={(el) => {
                    lineRefs.current[seg.id] = el;
                  }}
                  onClick={() => handleSentenceClick(seg.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSentenceClick(seg.id);
                    }
                  }}
                  className={`px-4 sm:px-5 py-4 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F7EFE0]'
                      : 'hover:bg-[#FAF6F0]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-mono text-xs tabular-nums pt-1 shrink-0 w-11 ${
                        isActive ? 'text-[#6E1A2E] font-semibold' : 'text-[#8A6222]'
                      }`}
                    >
                      ({seg.timeLabel})
                    </span>

                    <div className="flex-1 min-w-0">
                      <TranscriptHighlightedLine
                        es={seg.es}
                        isActive={isActive}
                        textClassName="text-[1.02rem]"
                        onWordSelect={() => {
                          if (sourceMode === 'local' && videoRef.current && !videoRef.current.paused) {
                            videoRef.current.pause();
                          }
                        }}
                      />

                      {isLineOpen && (
                        <p className="font-armenian mt-2.5 text-[0.98rem] leading-[1.7] text-[#4A101E] bg-[#F8F1E3] border border-[#DFCEB8] rounded-lg px-3.5 py-2">
                          {seg.hy}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => handlePlaySegment(e, seg.id)}
                        title={
                          sourceMode === 'local' && localVideoUrl
                            ? 'Reproducir este fragmento del vídeo'
                            : 'Escuchar frase (voz sintetizada en español)'
                        }
                        className={`p-2 rounded-lg border transition-colors ${
                          speakingId === seg.id || isActive
                            ? 'bg-[#6E1A2E] text-[#FAF6F0] border-[#6E1A2E]'
                            : 'border-[#E4D6C5] text-[#591424] hover:bg-[#F2EAE0]'
                        }`}
                      >
                        {speakingId === seg.id ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {sourceMode === 'local' && localVideoUrl && (
                        <button
                          type="button"
                          onClick={(e) => toggleRepeatSegment(e, seg.id)}
                          title="Repetir esta frase en bucle"
                          className={`p-2 rounded-lg border transition-colors ${
                            isRepeating
                              ? 'bg-[#A87A30] text-[#FAF6F0] border-[#A87A30]'
                              : 'border-[#E4D6C5] text-[#6B5459] hover:bg-[#F2EAE0]'
                          }`}
                        >
                          <Repeat className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
