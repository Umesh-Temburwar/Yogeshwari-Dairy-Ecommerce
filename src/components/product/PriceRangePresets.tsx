import React from 'react';
import { DAIRY_PRICE_PRESETS, PricePreset } from '@/constants/pricePresets';
import { triggerHaptic } from '@/utils/haptics';

export interface PriceRangePresetsProps {
  currentRange: [number, number];
  onSelectRange: (range: [number, number]) => void;
  className?: string;
}

export const PriceRangePresets: React.FC<PriceRangePresetsProps> = ({
  currentRange,
  onSelectRange,
  className = '',
}) => {
  const isMatch = (preset: PricePreset) =>
    currentRange[0] === preset.range[0] && currentRange[1] === preset.range[1];

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`} data-testid="price-range-presets">
      {DAIRY_PRICE_PRESETS.map((preset) => {
        const active = isMatch(preset);
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onSelectRange(preset.range);
            }}
            className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              active
                ? 'bg-emerald-50 text-emerald-800 border-emerald-500 font-bold shadow-2xs'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
};
