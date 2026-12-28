import { X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  title: string;
  detail?: string;
  tone: 'success' | 'warning' | 'info';
}

interface ToastBannerProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

const TONE_BAR: Record<ToastMessage['tone'], string> = {
  success: 'bg-[#C4F82A] text-[#0A0A0A]',
  warning: 'bg-[#FFD60A] text-[#0A0A0A]',
  info: 'bg-[#38BDF8] text-[#0A0A0A]',
};

export function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 neo-card-lg max-w-md w-[calc(100vw-2.5rem)] bg-white"
    >
      <div
        className={`px-3 py-1 border-b-2 border-[#0A0A0A] flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.08em] ${TONE_BAR[toast.tone]}`}
      >
        <span>ACTION LOGGED</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-0.5 hover:bg-[#0A0A0A] hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="p-3.5">
        <div className="font-bold text-[14px] text-[#0A0A0A]">{toast.title}</div>
        {toast.detail && (
          <div className="font-mono text-[11px] text-[#525252] mt-1">{toast.detail}</div>
        )}
      </div>
    </div>
  );
}

