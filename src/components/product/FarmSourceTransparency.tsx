import React from 'react';
import { MapPin, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

export interface FarmSourceTransparencyProps {
  className?: string;
  sourceLocation?: string;
}

export const FarmSourceTransparency: React.FC<FarmSourceTransparencyProps> = ({
  className = '',
  sourceLocation = 'Mandi Bazar Collection Hub, Ambajogai',
}) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-3 ${className}`}
      data-testid="farm-source-transparency"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            Farm-to-Door Purity Transparency
          </h4>
          <p className="text-[11px] text-slate-500">
            Real verification data directly from local Ambajogai dairy units
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-50">
          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800 block text-[11px]">Source Location</span>
            <span className="text-slate-600 text-[10.5px]">{sourceLocation}</span>
          </div>
        </div>

        <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-50">
          <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800 block text-[11px]">Batch Milking Time</span>
            <span className="text-slate-600 text-[10.5px]">5:00 AM - 6:30 AM Daily</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-bold text-slate-700">
        <span className="flex items-center gap-1 text-emerald-700">
          <CheckCircle2 className="w-3 h-3" /> Zero Adulteration Tested
        </span>
        <span className="flex items-center gap-1 text-emerald-700">
          <CheckCircle2 className="w-3 h-3" /> No Preservatives Added
        </span>
        <span className="flex items-center gap-1 text-emerald-700">
          <CheckCircle2 className="w-3 h-3" /> Cold Chain Maintained
        </span>
      </div>
    </div>
  );
};
