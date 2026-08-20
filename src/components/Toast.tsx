import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  text: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      id="toast-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            id={`toast-${toast.id}`}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-lg border shadow-2xl ${
              toast.type === 'success'
                ? 'bg-[#0E0E0E] border-[#4ADE80] text-[#F5F5F5]'
                : 'bg-[#0E0E0E] border-[#262626] text-[#F5F5F5]'
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
              ) : (
                <Info className="w-4 h-4 text-[#4ADE80] shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="p-1 text-[#888888] hover:text-[#F5F5F5] transition-colors ml-3"
              aria-label="Close notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
