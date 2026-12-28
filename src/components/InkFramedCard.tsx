import type { ReactNode } from 'react';

interface InkFramedCardProps {
  eyebrow: string;
  metric: string;
  sublabel?: string;
  badge?: ReactNode;
  accentHeader?: 'none' | 'lime' | 'pink' | 'red' | 'yellow';
  className?: string;
}

const HEADER_ACCENT: Record<NonNullable<InkFramedCardProps['accentHeader']>, string> = {
  none: '',
  lime: 'bg-[#C4F82A] text-[#0A0A0A]',
  pink: 'bg-[#FF2E93] text-[#0A0A0A]',
  red: 'bg-[#FF3B30] text-[#FFFFFF]',
  yellow: 'bg-[#FFD60A] text-[#0A0A0A]',
};

export function InkFramedCard({
  eyebrow,
  metric,
  sublabel,
  badge,
  accentHeader = 'none',
  className = '',
}: InkFramedCardProps) {
  return (
    <div className={`neo-card-lg flex flex-col justify-between bg-white ${className}`}>
      {accentHeader !== 'none' && (
        <div
          className={`px-4 py-1.5 border-b-[2.5px] border-[#0A0A0A] font-mono text-[10px] font-bold uppercase tracking-[0.08em] flex items-center justify-between ${HEADER_ACCENT[accentHeader]}`}
        >
          <span>{eyebrow}</span>
          {badge}
        </div>
      )}
      <div className="p-5 flex flex-col gap-2">
        {accentHeader === 'none' && (
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#525252]">
              {eyebrow}
            </span>
            {badge}
          </div>
        )}
        <div className="text-[30px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0A0A0A]">
          {metric}
        </div>
        {sublabel && (
          <div className="font-mono text-[11px] font-medium text-[#525252]">{sublabel}</div>
        )}
      </div>
    </div>
  );
}

