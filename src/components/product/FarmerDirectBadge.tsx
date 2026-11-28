import React from 'react';
import { Leaf } from 'lucide-react';

export interface FarmerDirectBadgeProps {
  className?: string;
}

export const FarmerDirectBadge: React.FC<FarmerDirectBadgeProps> = ({ className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[9.5px] font-bold text-amber-900 bg-amber-50 border border-amber-200/90 px-1.5 py-0.5 rounded-md leading-none shadow-2xs ${className}`}
      data-testid="farmer-direct-badge"
      title="Directly sourced from local Ambajogai dairy farmers"
    >
      <Leaf className="w-2.5 h-2.5 text-amber-600" />
      <span>Farmer Direct</span>
    </span>
  );
};
