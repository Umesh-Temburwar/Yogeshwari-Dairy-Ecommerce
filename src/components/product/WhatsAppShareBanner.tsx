import React, { useState } from 'react';
import { Share2, Check, MessageCircle } from 'lucide-react';
import { Product } from '@/types/ecommerce';
import { triggerHaptic } from '@/utils/haptics';

interface WhatsAppShareBannerProps {
  product: Product;
  className?: string;
}

export const WhatsAppShareBanner: React.FC<WhatsAppShareBannerProps> = ({
  product,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const shareText = `*योगेश्वरी डेअरी, अंबाजोगाई*\nताजे व १००% शुद्ध *${product.name}* (₹${product.price})\n१०-१५ मिनिटांत जलद होम डिलिव्हरी! येथे ऑर्डर करा: ${window.location.origin}/product/${product.id}`;

  const handleShareWhatsApp = () => {
    triggerHaptic('light');
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async () => {
    triggerHaptic('light');
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className={`p-3.5 sm:p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
          <MessageCircle className="w-5 h-5" />
        </div>
        <div className="min-w-0 text-xs">
          <h4 className="font-extrabold text-slate-900">
            Share with Family & Neighbors
          </h4>
          <p className="text-emerald-800 font-medium">
            कुटुंब आणि शेजाऱ्यांसोबत व्हॉट्सअॅपवर शेअर करा
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopyLink}
          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="px-3.5 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white" />
          <span>WhatsApp Share</span>
        </button>
      </div>
    </div>
  );
};
