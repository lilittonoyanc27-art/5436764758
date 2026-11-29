import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  FileText,
  Gamepad2,
  GraduationCap,
  Headphones,
  Languages,
  Menu,
  MessageSquare,
  Scale,
  Video,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionId } from './types';
import { useAppProgress } from './storage';
import { TranslationProvider, useTranslationContext } from './TranslatableText';
import { SectionVideo } from './SectionVideo';
import { SectionTranscript } from './SectionTranscript';
import { SectionVocabulary } from './SectionVocabulary';
import { SectionListening } from './SectionListening';
import { SectionGrammar } from './SectionGrammar';
import { SectionConversation } from './SectionConversation';
import { SectionDebate } from './SectionDebate';
import { SectionGames } from './SectionGames';
import { SectionExam } from './SectionExam';
import { SectionProgress } from './SectionProgress';
import { APP_IMAGES } from './dataTranscript';
import { ImageWithFallback } from './TranslatableText';

interface NavItem {
  id: SectionId;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'video', label: 'Vídeo', icon: Video },
  { id: 'transcript', label: 'Transcripción', icon: FileText },
  { id: 'vocabulary', label: 'Vocabulario', icon: BookOpen },
  { id: 'listening', label: 'Comprensión auditiva', icon: Headphones },
  { id: 'grammar', label: 'Gramática', icon: GraduationCap },
  { id: 'conversation', label: 'Conversación', icon: MessageSquare },
  { id: 'debate', label: 'Debate', icon: Scale },
  { id: 'games', label: 'Juegos', icon: Gamepad2 },
  { id: 'exam', label: 'Examen final', icon: Award },
  { id: 'progress', label: 'Mi progreso', icon: BarChart3 },
];

const AppShell: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('video');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoName, setLocalVideoName] = useState<string | null>(null);

  const { showAllTranslations, toggleShowAll } = useTranslationContext();
  const {
    progress,
    toggleVocabLearned,
    toggleTranscriptBookmark,
    markGrammarExerciseCompleted,
    updateListeningScores,
    saveConversationAnswer,
    toggleDebateExpressionUsed,
    recordGameResult,
    recordExamAttempt,
    updateSessionNotes,
    resetAllProgress,
  } = useAppProgress();

  useEffect(() => {
    return () => {
      if (localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [localVideoUrl]);

  const handleUploadLocalVideo = (file: File) => {
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    const url = URL.createObjectURL(file);
    setLocalVideoUrl(url);
    setLocalVideoName(file.name);
  };

  const handleClearLocalVideo = () => {
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    setLocalVideoUrl(null);
    setLocalVideoName(null);
  };

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241418] flex flex-col">
      {/* Top Bar: Clean 3-Zone Editorial Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-sm border-b border-[#E4D6C5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[4.5rem] py-2.5 flex flex-wrap items-center justify-between gap-3 sm:gap-5">
          {/* Zone 1: Brand Title */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Abrir menú de secciones"
              className="lg:hidden p-2 rounded-lg border border-[#E4D6C5] text-[#3E0D19] hover:bg-[#F2EAE0] shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('video')}
              className="font-serif text-lg sm:text-xl font-bold text-[#3E0D19] tracking-tight text-left leading-snug"
            >
              El poder de estar solo
            </button>
          </div>

          {/* Zone 2: Quick Primary Nav Links (Desktop) */}
          <nav
            aria-label="Accesos rápidos"
            className="hidden xl:flex flex-wrap items-center gap-5 text-sm font-medium text-[#591424]"
          >
            {(
              [
                { id: 'video', label: 'Vídeo' },
                { id: 'vocabulary', label: 'Vocabulario' },
                { id: 'grammar', label: 'Gramática' },
                { id: 'games', label: 'Juegos' },
                { id: 'exam', label: 'Examen final' },
              ] as const
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  activeSection === link.id
                    ? 'border-[#6E1A2E] text-[#3E0D19] font-semibold'
                    : 'border-transparent hover:text-[#3E0D19] hover:border-[#C49645]/60'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action — Global Armenian Translation Toggle */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={toggleShowAll}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                showAllTranslations
                  ? 'bg-[#C49645] text-[#290810] hover:bg-[#D8B46E]'
                  : 'bg-[#6E1A2E] text-[#FAF6F0] hover:bg-[#591424]'
              }`}
            >
              <Languages className="w-4 h-4 shrink-0" />
              <span>
                {showAllTranslations ? 'Ocultar armenio' : 'Traducir todo (HY)'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-[#290810]/50 backdrop-blur-xs">
          <div className="w-72 max-w-[85vw] h-full bg-[#FCF9F4] border-r border-[#E4D6C5] p-5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E4D6C5]">
                <span className="font-serif text-lg font-bold text-[#3E0D19]">
                  Menú de la unidad
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="p-1.5 rounded-lg text-[#591424] hover:bg-[#F2EAE0]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#6E1A2E] text-[#FAF6F0]'
                          : 'text-[#3E0D19] hover:bg-[#F2EAE0]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="leading-snug text-left">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Main 1440px Editorial Workspace: Sidebar Rail + Active Section Stage */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Desktop Sidebar Navigation (All 10 Sections) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-5">
          <nav
            aria-label="Secciones de estudio"
            className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] p-2.5 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    active
                      ? 'bg-[#3E0D19] text-[#FAF6F0]'
                      : 'text-[#3A2227] hover:bg-[#F2EAE0] hover:text-[#3E0D19]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#D8B46E]' : 'text-[#8A6222]'
                    }`}
                  />
                  <span className="leading-snug">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Subtle Thematic Vignette Card */}
          <div className="rounded-xl border border-[#E4D6C5] bg-[#FCF9F4] overflow-hidden">
            <div className="aspect-[4/3]">
              <ImageWithFallback
                src={APP_IMAGES.focus}
                alt="Ilustración de estudio y concentración profunda"
                fallbackTitle="Trabajo profundo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3.5 space-y-1">
              <p className="font-serif text-sm font-semibold text-[#3E0D19]">
                Nivel B1–B2
              </p>
              <p className="text-xs text-[#6B5459] leading-relaxed">
                Haz clic sobre cualquier texto en español para consultar el armenio al instante.
              </p>
            </div>
          </div>
        </aside>

        {/* Active Section Viewport */}
        <main className="lg:col-span-9 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeSection === 'video' && (
                <SectionVideo
                  localVideoUrl={localVideoUrl}
                  localVideoName={localVideoName}
                  onUploadLocalVideo={handleUploadLocalVideo}
                  onClearLocalVideo={handleClearLocalVideo}
                />
              )}

              {activeSection === 'transcript' && (
                <SectionTranscript
                  bookmarkedIds={progress.bookmarkedTranscriptIds}
                  onToggleBookmark={toggleTranscriptBookmark}
                />
              )}

              {activeSection === 'vocabulary' && (
                <SectionVocabulary
                  learnedIds={progress.learnedVocabIds}
                  onToggleLearned={toggleVocabLearned}
                />
              )}

              {activeSection === 'listening' && (
                <SectionListening
                  scores={progress.listeningScores}
                  onUpdateScores={updateListeningScores}
                />
              )}

              {activeSection === 'grammar' && (
                <SectionGrammar
                  completedExerciseIds={progress.completedGrammarExerciseIds}
                  onCompleteExercise={markGrammarExerciseCompleted}
                />
              )}

              {activeSection === 'conversation' && (
                <SectionConversation
                  savedAnswers={progress.conversationAnswers}
                  onSaveAnswer={saveConversationAnswer}
                />
              )}

              {activeSection === 'debate' && (
                <SectionDebate
                  usedExpressionIds={progress.usedDebateExpressionIds}
                  onToggleExpressionUsed={toggleDebateExpressionUsed}
                />
              )}

              {activeSection === 'games' && (
                <SectionGames
                  gamesCompleted={progress.gamesCompleted}
                  onRecordGameResult={recordGameResult}
                  localVideoUrl={localVideoUrl}
                />
              )}

              {activeSection === 'exam' && (
                <SectionExam
                  onRecordAttempt={recordExamAttempt}
                  lastAttempt={progress.examHistory[0]}
                />
              )}

              {activeSection === 'progress' && (
                <SectionProgress
                  progress={progress}
                  onUpdateNotes={updateSessionNotes}
                  onResetAll={resetAllProgress}
                  onNavigate={navigateTo}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4D6C5] bg-[#F2EAE0]/50 mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5459]">
          <span className="font-serif text-sm text-[#3E0D19]">
            La inteligencia y la soledad — El poder de estar solo
          </span>
          <span>Español B1–B2 · Traducción interactiva al armenio</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <TranslationProvider>
      <AppShell />
    </TranslationProvider>
  );
}
