import React from 'react';
import { Sparkles } from 'lucide-react';

export interface AuthenticFreshnessTagProps {
  batchText?: string;
  className?: string;
}

export const AuthenticFreshnessTag: React.FC<AuthenticFreshnessTagProps> = ({
  batchText = 'Morning Batch',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[9.5px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/90 px-1.5 py-0.5 rounded-md leading-none shadow-2xs ${className}`}
      data-testid="authentic-freshness-tag"
      title="Freshly processed and packed from today morning's farm batch"
    >
      <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
      <span>{batchText}</span>
    </span>
  );
};
