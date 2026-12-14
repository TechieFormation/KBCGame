import React, { useEffect } from 'react';
import { Clock } from 'lucide-react';
import { sounds } from '../utils/audio';

interface TimerGaugeProps {
  timer: number;
  maxTimer: number;
  isActive: boolean;
}

export const TimerGauge: React.FC<TimerGaugeProps> = ({
  timer,
  maxTimer,
  isActive
}) => {
  const percentage = Math.max(0, Math.min(100, (timer / (maxTimer || 45)) * 100));
  const isUrgent = timer <= 10 && isActive;

  useEffect(() => {
    if (isActive && timer > 0) {
      sounds.playTick(timer <= 5);
    }
  }, [timer, isActive]);

  let statusColor = 'text-emerald-400 border-emerald-500/50 bg-emerald-950/20';
  let barColor = 'bg-gradient-to-r from-emerald-500 to-teal-400';

  if (timer <= 10) {
    statusColor = 'text-rose-400 border-rose-500 bg-rose-950/30 animate-pulse';
    barColor = 'bg-gradient-to-r from-rose-600 to-rose-400';
  } else if (timer <= 20) {
    statusColor = 'text-amber-400 border-amber-500/60 bg-amber-950/20';
    barColor = 'bg-gradient-to-r from-amber-500 to-yellow-400';
  }

  return (
    <div
      id="kbc-timer-gauge"
      className="flex flex-col items-center justify-center space-y-1.5"
    >
      <div
        className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 ${statusColor}`}
      >
        <Clock className={`w-4 h-4 ${isUrgent ? 'animate-spin' : ''}`} />
        <span className="font-rajdhani font-bold text-lg sm:text-xl tracking-wider">
          {timer < 10 ? `0${timer}` : timer}s
        </span>
      </div>

      <div className="w-28 sm:w-36 h-1.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
        <div
          className={`h-full transition-all duration-1000 ease-linear rounded-full ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
