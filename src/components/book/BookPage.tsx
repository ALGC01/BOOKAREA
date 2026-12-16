import { forwardRef, type ReactNode } from 'react';

interface BookPageProps {
  children: ReactNode;
  hard?: boolean;
  active?: boolean;
  className?: string;
}

export const BookPage = forwardRef<HTMLDivElement, BookPageProps>(function BookPage(
  { children, hard = false, active = false, className = '' },
  ref,
) {
  return (
    <div
      ref={ref}
      data-density={hard ? 'hard' : undefined}
      className={`book-page paper relative h-full w-full overflow-hidden ${active ? 'is-active' : ''} ${className}`}
    >
      {children}
    </div>
  );
});
