import { forwardRef, useContext } from 'react';
import { BookPage } from '@/components/book/BookPage';
import { CurrentPageContext } from '@/components/book/currentPage';
import { FrontCover, FinalPage } from '@/components/book/pages/CoverPages';
import { DividerPage, IntroPage, MemoryPage, OutfitPage } from '@/components/book/pages/ChapterPages';
import { LetterPage } from '@/components/book/pages/LetterPage';
import { PhotosPage } from '@/components/book/pages/PhotosPage';
import type { PageSpec } from '@/lib/buildBookPages';

interface PageSheetProps {
  spec: PageSpec;
  index: number;
  onRestart: () => void;
}

function renderSpec(spec: PageSpec, eager: boolean, onRestart: () => void) {
  switch (spec.kind) {
    case 'cover':
      return <FrontCover />;
    case 'intro':
      return <IntroPage />;
    case 'divider':
      return <DividerPage numeral={spec.numeral} title={spec.title} accent={spec.accent} />;
    case 'outfit':
      return <OutfitPage outfit={spec.outfit} />;
    case 'memory':
      return <MemoryPage section={spec.section} />;
    case 'photos':
      return (
        <PhotosPage
          heading={spec.heading}
          accent={spec.accent}
          photos={spec.photos}
          layout={spec.layout}
          objectPosition={spec.objectPosition}
          eager={eager}
        />
      );
    case 'letter':
      return <LetterPage />;
    case 'final':
      return <FinalPage onRestart={onRestart} />;
    case 'blank':
      return null;
  }
}

export const PageSheet = forwardRef<HTMLDivElement, PageSheetProps>(function PageSheet({ spec, index, onRestart }, ref) {
  const current = useContext(CurrentPageContext);
  const isNear = index >= current - 1 && index <= current + 2;
  const hard = spec.kind === 'cover' || spec.kind === 'final';

  return (
    <BookPage ref={ref} hard={hard} active={isNear}>
      {renderSpec(spec, isNear, onRestart)}
    </BookPage>
  );
});
