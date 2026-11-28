import React, { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

interface ExpressDeliveryCountdownProps {
  className?: string;
}

export const ExpressDeliveryCountdown: React.FC<ExpressDeliveryCountdownProps> = ({
  className = '',
}) => {
  // Cycle countdown every 15 minutes (900 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    const now = Math.floor(Date.now() / 1000);
    return 900 - (now % 900);
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev <= 1 ? 900 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedTime = `${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;

  return (
    <div
      className={`bg-emerald-950 text-emerald-100 px-3 py-2 rounded-xl flex items-center justify-between text-xs border border-emerald-800/80 shadow-2xs ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
          <Zap className="w-3 h-3 fill-emerald-400" />
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-white text-[11px] sm:text-xs truncate">
            Next Express Dispatch
          </p>
          <p className="text-[10px] text-emerald-300">Ambajogai Mandi Dark Store</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0 bg-emerald-900/80 px-2 py-1 rounded-lg border border-emerald-700/60 font-mono font-bold text-emerald-200 text-xs">
        <Clock className="w-3 h-3 text-emerald-400" />
        <span>{formattedTime}</span>
      </div>
    </div>
  );
};
