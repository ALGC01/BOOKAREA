import { birthdayLetter } from '@/data/bookContent';
import { delayStyle } from '@/components/book/accents';
import { Flourish } from '@/components/book/Ornaments';

export function LetterPage() {
  return (
    <div className="flex h-full flex-col justify-center px-7 py-10 md:px-12">
      <p className="js-reveal font-body text-[11px] uppercase tracking-[0.35em] text-gold-700">A Birthday Letter</p>
      <p className="js-write mt-5 font-hand text-[28px] leading-snug text-wine-700 md:text-[34px]" style={delayStyle(400)}>
        {birthdayLetter.opening}
      </p>
      <div className="mt-5 space-y-4">
        {birthdayLetter.body.map((paragraph, index) => (
          <p
            key={index}
            className="js-write font-hand text-[21px] leading-[1.45] text-ink/90 md:text-[24px]"
            style={delayStyle(1400 + index * 1200)}
          >
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-6">
        <Flourish delay={4200} />
      </div>
      <p className="js-write mt-4 font-hand text-[22px] text-wine-700 md:text-[26px]" style={delayStyle(4500)}>
        {birthdayLetter.closing}
      </p>
      <p className="js-reveal mt-3 font-display text-lg tracking-[0.2em] text-gold-700" style={delayStyle(5400)}>
        {birthdayLetter.signature}
      </p>
    </div>
  );
}
