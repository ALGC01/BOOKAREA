import type { Accent } from '@/data/bookContent';
import { accentKicker } from '@/components/book/accents';
import { ImageFrame, MissingPhotoFrame } from '@/components/book/ImageFrame';
import type { Photo } from '@/lib/photos';
import type { PhotoLayout } from '@/lib/buildBookPages';

interface PhotosPageProps {
  heading: string;
  accent: Accent;
  photos: Photo[];
  layout: PhotoLayout;
  objectPosition: string;
  eager: boolean;
}

function gridClassFor(layout: PhotoLayout): string {
  switch (layout) {
    case 'quad':
      return 'grid h-full grid-cols-2 grid-rows-2 gap-3 md:gap-4';
    case 'trio':
      return 'grid h-full grid-cols-5 grid-rows-2 gap-3 md:gap-4';
    case 'hero':
      return 'flex h-full flex-col gap-3 md:gap-4';
    case 'pair':
      return 'flex h-full flex-col gap-4';
    default:
      return 'flex h-full flex-col';
  }
}

function cellClassFor(layout: PhotoLayout, index: number): string {
  if (layout === 'trio') return index === 0 ? 'col-span-3 row-span-2' : 'col-span-2 row-span-1';
  if (layout === 'hero') return index === 0 ? 'flex-[3] min-h-0' : 'flex-[2] min-h-0';
  if (layout === 'pair' || layout === 'full') return 'min-h-0 flex-1';
  return 'min-h-0 min-w-0';
}

export function PhotosPage({ heading, accent, photos, layout, objectPosition, eager }: PhotosPageProps) {
  return (
    <div className="flex h-full flex-col px-5 py-7 md:px-8 md:py-9">
      <div className="mb-4 flex items-center gap-3">
        <span className={`font-body text-[10px] uppercase tracking-[0.3em] ${accentKicker[accent]}`}>{heading}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-gold-500/60 to-transparent" aria-hidden="true" />
      </div>

      {layout === 'empty' ? (
        <div className="min-h-0 flex-1">
          <MissingPhotoFrame label={heading} className="h-full" />
        </div>
      ) : (
        <div className={`min-h-0 flex-1 ${gridClassFor(layout)}`}>
          {photos.map((photo, index) => (
            <div key={photo.src} className={`min-h-0 min-w-0 ${cellClassFor(layout, index)}`}>
              <ImageFrame src={photo.src} alt={photo.alt} eager={eager} delay={180 * index} objectPosition={objectPosition} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
