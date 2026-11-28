import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { triggerHaptic } from '@/utils/haptics';

export const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsVisible(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    triggerHaptic('light');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+76px)] sm:bottom-8 left-3.5 sm:left-auto sm:right-22 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 shadow-float flex items-center justify-center cursor-pointer transition-all active:scale-90 animate-fade-in"
      title="Back to Top"
      aria-label="Back to Top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
