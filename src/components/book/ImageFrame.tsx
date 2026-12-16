import { useState } from 'react';
import { delayStyle } from '@/components/book/accents';

interface ImageFrameProps {
  src: string;
  alt: string;
  eager: boolean;
  delay?: number;
  objectPosition?: string;
  className?: string;
}

export function ImageFrame({ src, alt, eager, delay = 0, objectPosition = 'center', className = '' }: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex h-full w-full items-center justify-center border border-dashed border-gold-500/60 bg-ivory p-4 text-center font-body text-xs text-wine-700 ${className}`}>
        This photograph could not be loaded.
      </div>
    );
  }

  return (
    <div className={`js-photo flex h-full w-full items-center justify-center bg-ivory/70 p-2 ${className}`} style={delayStyle(delay)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain shadow-[0_10px_24px_-8px_rgba(43,33,24,0.35)]"
        style={{ objectPosition }}
      />
    </div>
  );
}

export function MissingPhotoFrame({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`js-photo flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-gold-500/70 bg-ivory/60 p-6 text-center ${className}`}>
      <span className="font-display text-2xl italic text-wine-700">Photograph to come</span>
      <span className="font-body text-xs uppercase tracking-[0.2em] text-ink/70">{label}</span>
    </div>
  );
}
