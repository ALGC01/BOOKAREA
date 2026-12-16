import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { NavigationEntry } from '@/lib/buildBookPages';

interface BookNavigationProps {
  currentPage: number;
  totalPages: number;
  navigation: NavigationEntry[];
  onPrevious: () => void;
  onNext: () => void;
  onJump: (pageIndex: number) => void;
  onRestart: () => void;
}

export function BookNavigation({
  currentPage,
  totalPages,
  navigation,
  onPrevious,
  onNext,
  onJump,
  onRestart,
}: BookNavigationProps) {
  const activeLabel = [...navigation].reverse().find((entry) => entry.pageIndex <= currentPage)?.label;
  const atStart = currentPage <= 0;
  const atEnd = currentPage >= totalPages - 1;

  return (
    <nav aria-label="Book navigation" className="flex w-full max-w-3xl flex-col items-center gap-4">
      <div className="flex w-full items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevious}
          disabled={atStart}
          aria-label="Previous page"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/60 bg-paper text-wine-700 shadow-sm transition-all duration-300 hover:-translate-x-0.5 hover:bg-wine-700 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:bg-paper disabled:hover:text-wine-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex min-w-0 flex-col items-center text-center">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-ink/70" aria-live="polite">
            Page {currentPage + 1} of {totalPages}
          </p>
          <p className="mt-1 max-w-[16rem] truncate font-display text-base italic text-wine-700 md:text-lg">
            {activeLabel}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart book"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/60 bg-paper text-wine-700 shadow-sm transition-all duration-300 hover:rotate-[-45deg] hover:bg-wine-700 hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={atEnd}
            aria-label="Next page"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/60 bg-paper text-wine-700 shadow-sm transition-all duration-300 hover:translate-x-0.5 hover:bg-wine-700 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:bg-paper disabled:hover:text-wine-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul className="flex w-full flex-wrap justify-center gap-2" aria-label="Chapters">
        {navigation.map((entry) => {
          const isActive = entry.label === activeLabel;
          return (
            <li key={entry.label}>
              <button
                type="button"
                onClick={() => onJump(entry.pageIndex)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 font-body text-[11px] uppercase tracking-[0.15em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                  isActive ? 'bg-wine-700 text-ivory' : 'text-ink/75 hover:bg-gold-300/30 hover:text-wine-700'
                }`}
              >
                {entry.label.split(' · ')[0]}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
