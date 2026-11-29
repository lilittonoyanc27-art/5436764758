import React, { createContext, useContext, useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface TranslationContextValue {
  showAllTranslations: boolean;
  toggleShowAll: () => void;
  globalEpoch: number;
}

const TranslationContext = createContext<TranslationContextValue>({
  showAllTranslations: false,
  toggleShowAll: () => {},
  globalEpoch: 0,
});

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showAllTranslations, setShowAllTranslations] = useState(false);
  const [globalEpoch, setGlobalEpoch] = useState(0);

  const toggleShowAll = () => {
    setShowAllTranslations((prev) => !prev);
    setGlobalEpoch((e) => e + 1);
  };

  return (
    <TranslationContext.Provider value={{ showAllTranslations, toggleShowAll, globalEpoch }}>
      {children}
    </TranslationContext.Provider>
  );
};

export function useTranslationContext() {
  return useContext(TranslationContext);
}

interface TranslatableTextProps {
  es: string;
  hy: string;
  className?: string;
  esClassName?: string;
  hyClassName?: string;
  inline?: boolean;
  darkSurface?: boolean;
  onBeforeToggle?: (nextOpen: boolean) => void;
  forceOpen?: boolean;
  as?: 'div' | 'span' | 'p' | 'h2' | 'h3';
}

export const TranslatableText: React.FC<TranslatableTextProps> = ({
  es,
  hy,
  className = '',
  esClassName = '',
  hyClassName = '',
  inline = false,
  darkSurface = false,
  onBeforeToggle,
  forceOpen,
  as = 'div',
}) => {
  const { showAllTranslations, globalEpoch } = useTranslationContext();
  const [localOpen, setLocalOpen] = useState<boolean>(showAllTranslations);

  useEffect(() => {
    setLocalOpen(showAllTranslations);
  }, [showAllTranslations, globalEpoch]);

  const isOpen = forceOpen !== undefined ? forceOpen : localOpen;

  const handleToggle = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    const next = !isOpen;
    onBeforeToggle?.(next);
    if (forceOpen === undefined) {
      setLocalOpen(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle(e);
    }
  };

  if (inline) {
    return (
      <span
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        title="Haz clic para ver u ocultar la traducción al armenio"
        className={`inline cursor-pointer rounded-sm transition-colors duration-150 ${
          darkSurface
            ? 'hover:bg-[#D8B46E]/15 decoration-[#D8B46E]/55'
            : 'hover:bg-[#A87A30]/10 decoration-[#A87A30]/45'
        } underline decoration-dotted underline-offset-4 ${className}`}
      >
        <span className={esClassName}>{es}</span>
        {isOpen && (
          <span
            className={`font-armenian ml-2 inline-block text-[0.92em] font-normal no-underline ${
              darkSurface
                ? 'text-[#E7CB91]'
                : 'text-[#6E1A2E]'
            } ${hyClassName}`}
          >
            — {hy}
          </span>
        )}
      </span>
    );
  }

  const Tag = as;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      title="Haz clic para ver u ocultar la traducción al armenio"
      className={`group cursor-pointer text-left transition-colors duration-150 rounded-md ${className}`}
    >
      <Tag
        className={`transition-colors duration-150 ${
          darkSurface
            ? 'group-hover:text-[#E7CB91]'
            : 'group-hover:text-[#6E1A2E]'
        } ${esClassName}`}
      >
        {es}
      </Tag>
      {isOpen && (
        <div
          className={`font-armenian mt-2 text-[1rem] leading-[1.7] rounded-lg px-4 py-2.5 transition-opacity duration-150 ${
            darkSurface
              ? 'bg-[#290810]/80 text-[#F6E3B4] border border-[#D8B46E]/35'
              : 'bg-[#F8F1E3] text-[#4A101E] border border-[#DFCEB8]'
          } ${hyClassName}`}
        >
          {hy}
        </div>
      )}
    </div>
  );
};

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'La inteligencia y la soledad',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3E0D19] via-[#591424] to-[#290810] text-[#F7EFE0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 text-[#D8B46E] mb-3 opacity-85" />
        <span className="font-serif text-lg text-[#FAF6F0]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
