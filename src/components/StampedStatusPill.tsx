import type { ReactNode } from 'react';

export type PillTone = 'success' | 'warning' | 'destructive' | 'info' | 'violet' | 'neutral' | 'inverted';

interface StampedStatusPillProps {
  tone: PillTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<PillTone, string> = {
  success: 'bg-[#C4F82A] text-[#0A0A0A]',
  warning: 'bg-[#FFD60A] text-[#0A0A0A]',
  destructive: 'bg-[#FF3B30] text-[#FFFFFF]',
  info: 'bg-[#38BDF8] text-[#0A0A0A]',
  violet: 'bg-[#8B5CF6] text-[#FFFFFF]',
  neutral: 'bg-[#FFFDF0] text-[#0A0A0A]',
  inverted: 'bg-[#0A0A0A] text-[#C4F82A]',
};

export function StampedStatusPill({ tone, children, className = '' }: StampedStatusPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 border-2 border-[#0A0A0A] font-mono text-[10px] font-bold uppercase tracking-[0.06em] whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

