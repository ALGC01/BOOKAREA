interface OrnamentProps {
  className?: string;
  delay?: number;
  tone?: 'gold' | 'silver';
}

const TONE_STROKE = { gold: '#B8924A', silver: '#9AA1AD' } as const;

export function Flourish({ className = '', delay = 300, tone = 'gold' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 16"
      className={`h-4 w-48 ${className}`}
      aria-hidden="true"
      fill="none"
    >
      <path
        className="js-draw"
        style={{ animationDelay: `${delay}ms` }}
        d="M4 8 C 40 0, 62 16, 100 8 S 160 0, 196 8"
        stroke={TONE_STROKE[tone]}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="100" cy="8" r="2" fill={TONE_STROKE[tone]} />
    </svg>
  );
}

export function GoldRule({ className = '', delay = 200 }: OrnamentProps) {
  return (
    <div
      className={`js-rule h-px w-24 origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-transparent ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      aria-hidden="true"
    />
  );
}
