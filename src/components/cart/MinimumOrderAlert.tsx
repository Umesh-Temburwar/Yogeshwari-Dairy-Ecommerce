import React from 'react';
import { AlertCircle, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';

interface MinimumOrderAlertProps {
  currentTotal: number;
  minimumThreshold?: number;
  freeDeliveryThreshold?: number;
}

export const MinimumOrderAlert: React.FC<MinimumOrderAlertProps> = ({
  currentTotal,
  minimumThreshold = 99,
  freeDeliveryThreshold = 199,
}) => {
  if (currentTotal >= freeDeliveryThreshold) {
    return (
      <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-2.5 text-xs text-emerald-800 flex items-center gap-2">
        <span className="text-sm">🎉</span>
        <span className="font-semibold">
          Yay! You unlocked <strong>FREE delivery</strong> on this order.
        </span>
      </div>
    );
  }

  const remainingForFree = freeDeliveryThreshold - currentTotal;

  if (currentTotal < minimumThreshold) {
    const diff = minimumThreshold - currentTotal;
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-900 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">
            Add items worth {formatPrice(diff)} more to reach minimum order value ({formatPrice(minimumThreshold)}).
          </p>
          <p className="text-[11px] text-amber-700 mt-0.5">
            Add fresh milk or paneer to proceed to checkout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-xl p-2.5 text-xs text-emerald-900 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <ShoppingBag className="w-4 h-4 text-emerald-700 shrink-0" />
        <span>
          Add items worth <strong>{formatPrice(remainingForFree)}</strong> more for <strong>FREE Delivery</strong>
        </span>
      </div>
      <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden shrink-0">
        <div
          className="bg-emerald-600 h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, Math.round((currentTotal / freeDeliveryThreshold) * 100))}%` }}
        />
      </div>
    </div>
  );
};
