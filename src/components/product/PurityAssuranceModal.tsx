import React from 'react';
import { X, ShieldCheck, CheckCircle2, Award, Thermometer, Droplets } from 'lucide-react';
import { triggerHaptic } from '@/utils/haptics';

interface PurityAssuranceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PurityAssuranceModal: React.FC<PurityAssuranceModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="purity-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-100 overflow-hidden relative animate-scale-up">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onClose();
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Close purity assurance dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 id="purity-modal-title" className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              100% Purity & Lab Test Guarantee
            </h2>
            <p className="text-xs text-emerald-800 font-bold">
              योगेश्वरी डेअरी — ५-स्तरीय शुद्धता पडताळणी
            </p>
          </div>
        </div>

        {/* Purity Verification Steps */}
        <div className="space-y-3 my-4">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <Droplets className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <h4 className="font-extrabold text-slate-900">Lactometer Density Test (28-30 LR)</h4>
              <p className="text-slate-500 mt-0.5">
                Each batch is measured to confirm zero added water or dilution before pasteurization.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <h4 className="font-extrabold text-slate-900">Gerber Method Fat Verification</h4>
              <p className="text-slate-500 mt-0.5">
                Certified 3.5% Fat for Cow Milk and 6.5% Fat for Buffalo Milk, naturally cream-rich.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
              <Thermometer className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <h4 className="font-extrabold text-slate-900">4°C Immediate Cold-Chain Chilling</h4>
              <p className="text-slate-500 mt-0.5">
                Chilled within 45 minutes of milking to preserve natural aroma, sweetness, and enzymes.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-xs text-emerald-950">
              <h4 className="font-extrabold">Zero Adulteration Guarantee</h4>
              <p className="text-emerald-800 mt-0.5">
                Strict laboratory check: 0% Urea, 0% Starch, 0% Detergent, and 0% Synthetic Preservatives.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onClose();
            }}
            className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            Understood & Verified
          </button>
        </div>
      </div>
    </div>
  );
};
