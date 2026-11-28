import React from 'react';
import { X } from 'lucide-react';
import { FilterFacets } from '@/types/flipkart';
import { triggerHaptic } from '@/utils/haptics';

interface ActiveFilterChipsProps {
  facets: FilterFacets;
  onUpdateFacets: (updater: (prev: FilterFacets) => FilterFacets) => void;
  onResetFacets: () => void;
}

export const ActiveFilterChips: React.FC<ActiveFilterChipsProps> = ({
  facets,
  onUpdateFacets,
  onResetFacets,
}) => {
  const chips: { id: string; label: string; onRemove: () => void }[] = [];

  // Selected Brands
  facets.selectedBrands.forEach((b) => {
    chips.push({
      id: `brand-${b}`,
      label: `Brand: ${b}`,
      onRemove: () => {
        onUpdateFacets((prev) => ({
          ...prev,
          selectedBrands: prev.selectedBrands.filter((item) => item !== b),
        }));
      },
    });
  });

  // Discount
  if (facets.minDiscount !== null) {
    chips.push({
      id: 'discount',
      label: `${facets.minDiscount}% or more`,
      onRemove: () => {
        onUpdateFacets((prev) => ({ ...prev, minDiscount: null }));
      },
    });
  }

  // Price range
  if (facets.priceRange[0] > 0 || facets.priceRange[1] < 2000) {
    chips.push({
      id: 'price',
      label: `₹${facets.priceRange[0]} - ₹${facets.priceRange[1]}`,
      onRemove: () => {
        onUpdateFacets((prev) => ({ ...prev, priceRange: [0, 2000] }));
      },
    });
  }

  // Fast Delivery
  if (facets.fastDeliveryOnly) {
    chips.push({
      id: 'fast-delivery',
      label: '⚡ 10-15m Express',
      onRemove: () => {
        onUpdateFacets((prev) => ({ ...prev, fastDeliveryOnly: false }));
      },
    });
  }

  // Stock Filter
  if (!facets.inStockOnly) {
    chips.push({
      id: 'include-out-of-stock',
      label: 'Including Out of Stock',
      onRemove: () => {
        onUpdateFacets((prev) => ({ ...prev, inStockOnly: true }));
      },
    });
  }

  if (chips.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Active product filters"
      className="flex items-center gap-2 flex-wrap py-2"
    >
      <span className="sr-only" aria-live="polite">
        {chips.length} filter{chips.length === 1 ? '' : 's'} active
      </span>
      <span className="text-[11px] font-bold text-slate-500 uppercase">
        Active Filters:
      </span>
      {chips.map((chip) => (
        <span
          key={chip.id}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50/80 border border-emerald-500/80 text-emerald-900 rounded-lg text-xs font-semibold shadow-2xs"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              chip.onRemove();
            }}
            className="text-emerald-700 hover:text-rose-600 cursor-pointer"
            aria-label={`Remove filter ${chip.label}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={() => {
          triggerHaptic('light');
          onResetFacets();
        }}
        aria-label="Clear all active filters"
        className="text-xs font-bold text-rose-600 hover:underline ml-1 cursor-pointer"
      >
        Clear All
      </button>
    </div>
  );
};
