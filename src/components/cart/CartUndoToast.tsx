import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import { Product } from '@/types/ecommerce';
import { triggerHaptic } from '@/utils/haptics';

interface CartUndoToastProps {
  removedItem: {
    product: Product;
    quantity: number;
  } | null;
  onUndo: () => void;
  onDismiss: () => void;
}

export const CartUndoToast: React.FC<CartUndoToastProps> = ({
  removedItem,
  onUndo,
  onDismiss,
}) => {
  if (!removedItem) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-50 bg-slate-900 text-white p-3 sm:p-3.5 rounded-2xl shadow-xl border border-slate-700/80 flex items-center justify-between gap-3 animate-slide-up"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
          <RotateCcw className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="min-w-0 text-xs">
          <p className="font-bold truncate">Removed {removedItem.product.name}</p>
          <p className="text-[11px] text-slate-400">Qty: {removedItem.quantity}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('medium');
            onUndo();
          }}
          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black rounded-lg transition-colors cursor-pointer shadow-2xs"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onDismiss();
          }}
          className="w-7 h-7 rounded-lg text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
