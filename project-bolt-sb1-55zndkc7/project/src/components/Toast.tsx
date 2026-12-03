import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

export default function Toast({ message, show, onClose }: ToastProps) {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-[60] flex justify-center px-4">
      <div className="animate-toast-in pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3 shadow-xl">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500">
          <CheckCircle2 size={18} className="text-white" strokeWidth={2.5} />
        </div>
        <p className="max-w-[260px] text-sm font-medium leading-snug text-white">{message}</p>
        <button onClick={onClose} className="ml-1 text-ink-400 transition-colors hover:text-white" aria-label="닫기">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
