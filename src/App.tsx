import { lazy, Suspense } from 'react';
import { BookViewer } from '@/components/book/BookViewer';

const ImageValidationPanel = import.meta.env.DEV ? lazy(() => import('@/components/dev/ImageValidationPanel')) : null;

function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center overflow-x-hidden px-3 py-8 md:px-8 md:py-12">
      <BookViewer />
      {ImageValidationPanel && (
        <Suspense fallback={null}>
          <ImageValidationPanel />
        </Suspense>
      )}
    </main>
  );
}

export default App;
