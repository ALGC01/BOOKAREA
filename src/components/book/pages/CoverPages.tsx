import { bookIdentity, finalMessage } from '@/data/bookContent';
import { delayStyle } from '@/components/book/accents';
import { Flourish, GoldRule } from '@/components/book/Ornaments';

export function FrontCover() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-wine-700 px-8 text-center text-ivory">
      <div aria-hidden="true" className="gold-frame pointer-events-none absolute inset-4" />
      <p className="js-reveal font-body text-xs uppercase tracking-[0.5em] text-gold-300" style={delayStyle(200)}>
        {bookIdentity.brand}
      </p>
      <h1 className="js-reveal mt-8 font-display text-5xl uppercase leading-[1.1] tracking-[0.06em] md:text-6xl" style={delayStyle(400)}>
        The Beauty
        <br />
        of Heena
      </h1>
      <p className="js-reveal mt-5 font-display text-xl italic text-gold-300" style={delayStyle(700)}>
        {bookIdentity.tagline}
      </p>
      <div className="mt-7">
        <Flourish delay={900} />
      </div>
      <p className="js-reveal mt-6 font-body text-[11px] uppercase tracking-[0.4em] text-silver-200" style={delayStyle(1100)}>
        {bookIdentity.edition}
      </p>
      <p className="js-reveal absolute bottom-10 px-6 font-hand text-2xl text-gold-300" style={delayStyle(1400)}>
        &ldquo;{bookIdentity.supportingLine}&rdquo;
      </p>
    </div>
  );
}

export function FinalPage({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-wine-900 px-8 py-10 text-center text-ivory">
      <div aria-hidden="true" className="gold-frame pointer-events-none absolute inset-4" />
      <div className="space-y-4 font-body text-[13px] leading-[1.6] text-ivory/90 md:text-sm">
        {finalMessage.paragraphs.map((paragraph, index) => (
          <p key={index} className="js-reveal" style={delayStyle(300 + index * 500)}>
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-6">
        <GoldRule className="mx-auto w-16" delay={2000} />
      </div>
      <div className="mt-6 space-y-2">
        {finalMessage.endingLines.map((line, index) => (
          <p
            key={line}
            className={`js-reveal font-display ${index === 0 ? 'text-xs tracking-[0.5em] text-gold-300' : 'text-xl tracking-[0.2em] text-ivory'}`}
            style={delayStyle(2200 + index * 300)}
          >
            {line}
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={onRestart}
        className="js-reveal mt-8 rounded-full border border-gold-300 px-6 py-2 font-body text-xs uppercase tracking-[0.3em] text-gold-300 transition-colors duration-300 hover:bg-gold-300 hover:text-wine-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
        style={delayStyle(3200)}
      >
        Read again
      </button>
    </div>
  );
}
