import React from 'react';
import { ShieldCheck } from 'lucide-react';

export interface LabTestedBadgeProps {
  className?: string;
  testType?: string;
}

export const LabTestedBadge: React.FC<LabTestedBadgeProps> = ({
  className = '',
  testType = 'Lactometer Tested',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[9.5px] font-bold text-sky-900 bg-sky-50 border border-sky-200/90 px-1.5 py-0.5 rounded-md leading-none shadow-2xs ${className}`}
      data-testid="lab-tested-badge"
      title="Daily testing performed for SNF, fat content, and purity"
    >
      <ShieldCheck className="w-2.5 h-2.5 text-sky-600" />
      <span>{testType}</span>
    </span>
  );
};
