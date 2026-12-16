import { introduction, type Accent, type MemorySection, type Outfit } from '@/data/bookContent';
import { accentKicker, delayStyle, dividerTheme } from '@/components/book/accents';
import { Flourish, GoldRule } from '@/components/book/Ornaments';

function FrameInset({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`gold-frame pointer-events-none absolute inset-3 md:inset-4 ${className}`} />;
}

export function IntroPage() {
  return (
    <div className="flex h-full flex-col justify-center px-7 py-10 text-center md:px-12">
      <FrameInset />
      <p className="js-reveal font-body text-[11px] uppercase tracking-[0.35em] text-gold-700">Introduction</p>
      <h2 className="js-reveal mt-4 font-display text-4xl leading-[1.2] text-wine-700 md:text-5xl" style={delayStyle(150)}>
        {introduction.title}
      </h2>
      <div className="mt-5 flex justify-center">
        <Flourish delay={400} />
      </div>
      <div className="mt-6 space-y-4 font-body text-[13px] leading-[1.5] text-ink/85 md:text-[15px]">
        {introduction.paragraphs.map((paragraph, index) => (
          <p key={index} className="js-reveal" style={delayStyle(600 + index * 350)}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export function DividerPage({ numeral, title, accent }: { numeral: string; title: string; accent: Accent }) {
  const theme = dividerTheme[accent];
  return (
    <div className={`flex h-full flex-col items-center justify-center px-8 text-center ${theme.surface}`}>
      <FrameInset className={accent === 'wine' || accent === 'royal' ? 'opacity-60' : ''} />
      <p className={`js-reveal font-body text-[11px] uppercase tracking-[0.4em] ${theme.kicker}`}>{numeral}</p>
      <h2 className={`js-reveal mt-5 font-display text-4xl leading-[1.15] md:text-5xl ${theme.title}`} style={delayStyle(200)}>
        {title}
      </h2>
      <div className="mt-6">
        <GoldRule className="mx-auto w-16" delay={500} />
      </div>
      <div className="mt-6">
        <Flourish delay={700} tone={accent === 'royal' || accent === 'silver' ? 'silver' : 'gold'} />
      </div>
    </div>
  );
}

export function OutfitPage({ outfit }: { outfit: Outfit }) {
  return (
    <div className="flex h-full flex-col justify-center px-7 py-10 text-center md:px-12">
      <FrameInset />
      <p className={`js-reveal font-body text-[11px] uppercase tracking-[0.35em] ${accentKicker[outfit.accent]}`}>
        Look {outfit.number}
      </p>
      <h2 className="js-reveal mt-3 font-display text-3xl leading-[1.2] text-wine-700 md:text-4xl" style={delayStyle(150)}>
        {outfit.title}
      </h2>
      <div className="mt-4 flex justify-center">
        <GoldRule className="mx-auto" delay={350} />
      </div>
      <p className="js-reveal mt-4 font-body text-sm text-ink/75" style={delayStyle(450)}>
        {outfit.caption}
      </p>
      <blockquote className="js-write mt-7 font-hand text-[28px] leading-snug text-wine-700 md:text-[34px]" style={delayStyle(700)}>
        &ldquo;{outfit.quote}&rdquo;
      </blockquote>
      {outfit.description && (
        <p className="js-reveal mt-6 font-body text-[13px] leading-[1.5] text-ink/80 md:text-sm" style={delayStyle(1300)}>
          {outfit.description}
        </p>
      )}
    </div>
  );
}

export function MemoryPage({ section }: { section: MemorySection }) {
  return (
    <div className="flex h-full flex-col justify-center px-7 py-10 text-center md:px-12">
      <FrameInset />
      <p className="js-reveal font-body text-[11px] uppercase tracking-[0.35em] text-wine-500">Personal Memories</p>
      <h2 className="js-reveal mt-3 font-display text-3xl leading-[1.2] text-wine-700 md:text-4xl" style={delayStyle(150)}>
        {section.title}
      </h2>
      <div className="mt-4 flex justify-center">
        <Flourish delay={350} />
      </div>
      <p className="js-reveal mt-6 font-hand text-2xl leading-snug text-ink/85 md:text-3xl" style={delayStyle(600)}>
        {section.text}
      </p>
    </div>
  );
}
