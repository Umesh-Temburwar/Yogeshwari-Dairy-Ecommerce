import React from 'react';

interface DietaryBadgeProps {
  type: 'veg' | 'high_protein' | 'gluten_free';
  className?: string;
}

export const DietaryBadge: React.FC<DietaryBadgeProps> = ({ type, className = '' }) => {
  if (type === 'veg') {
    return (
      <span
        title="100% Pure Vegetarian"
        className={`inline-flex items-center justify-center w-3.5 h-3.5 border border-emerald-600 rounded-2xs p-0.5 bg-white shrink-0 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
      </span>
    );
  }

  if (type === 'high_protein') {
    return (
      <span
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[9.5px] font-black shrink-0 ${className}`}
      >
        <span>💪</span>
        <span>High Protein</span>
      </span>
    );
  }

  if (type === 'gluten_free') {
    return (
      <span
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-teal-800 text-[9.5px] font-bold shrink-0 ${className}`}
      >
        <span>🌾</span>
        <span>Gluten-Free</span>
      </span>
    );
  }

  return null;
};
