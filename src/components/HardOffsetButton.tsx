import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'destructive' | 'dark';
type ButtonSize = 'sm' | 'md';

interface HardOffsetButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[#FF2E93] text-[#0A0A0A]',
  secondary: 'bg-[#C4F82A] text-[#0A0A0A]',
  neutral: 'bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#FFF4B8]',
  destructive: 'bg-[#FF3B30] text-[#FFFFFF]',
  dark: 'bg-[#0A0A0A] text-[#C4F82A]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[11px]',
  md: 'px-4 py-2.5 text-[13px]',
};

export function HardOffsetButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: HardOffsetButtonProps) {
  return (
    <button
      type="button"
      className={`neo-btn inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-[0.05em] cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

