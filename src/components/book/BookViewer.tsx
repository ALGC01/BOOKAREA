import { useCallback, useEffect, useMemo, useRef, useState, type ComponentProps } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { BookNavigation } from '@/components/book/BookNavigation';
import { CurrentPageContext } from '@/components/book/currentPage';
import { PageSheet } from '@/components/book/PageSheet';
import { buildBookPlan } from '@/lib/buildBookPages';

type FlipBookProps = Omit<ComponentProps<typeof HTMLFlipBook>, 'children' | 'className' | 'style'>;

const BOOK_SETTINGS: FlipBookProps = {
  startPage: 0,
  size: 'stretch',
  width: 420,
  height: 600,
  minWidth: 280,
  maxWidth: 780,
  minHeight: 400,
  maxHeight: 1100,
  drawShadow: true,
  flippingTime: 900,
  usePortrait: true,
  startZIndex: 0,
  autoSize: true,
  maxShadowOpacity: 0.35,
  showCover: true,
  mobileScrollSupport: true,
  clickEventForward: true,
  useMouseEvents: true,
  swipeDistance: 30,
  showPageCorners: true,
  disableFlipByClick: false,
};

interface PageFlipController {
  flip: (pageIndex: number) => void;
  flipNext: () => void;
  flipPrev: () => void;
}

interface FlipEvent {
  data: number;
}

const plan = buildBookPlan();

export function BookViewer() {
  const flipRef = useRef<{ pageFlip: () => PageFlipController | undefined } | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const controller = useCallback(() => flipRef.current?.pageFlip(), []);
  const goTo = useCallback((pageIndex: number) => controller()?.flip(pageIndex), [controller]);
  const restart = useCallback(() => goTo(0), [goTo]);
  const previous = useCallback(() => controller()?.flipPrev(), [controller]);
  const next = useCallback(() => controller()?.flipNext(), [controller]);
  const handleFlip = useCallback((event: FlipEvent) => setCurrentPage(event.data), []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select')) return;
      if (event.key === 'ArrowRight') controller()?.flipNext();
      if (event.key === 'ArrowLeft') controller()?.flipPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [controller]);

  const pages = useMemo(
    () =>
      plan.pages.map((spec, index) => (
        <PageSheet key={spec.id} spec={spec} index={index} onRestart={restart} />
      )),
    [restart],
  );

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <CurrentPageContext.Provider value={currentPage}>
        <div className="w-full drop-shadow-[0_24px_40px_rgba(43,33,24,0.25)]">
          <HTMLFlipBook ref={flipRef} className="mx-auto" style={{}} {...BOOK_SETTINGS} onFlip={handleFlip}>
            {pages}
          </HTMLFlipBook>
        </div>
      </CurrentPageContext.Provider>

      <BookNavigation
        currentPage={currentPage}
        totalPages={plan.pages.length}
        navigation={plan.navigation}
        onPrevious={previous}
        onNext={next}
        onJump={goTo}
        onRestart={restart}
      />
    </div>
  );
}
