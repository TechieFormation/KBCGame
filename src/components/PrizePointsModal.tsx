import React from 'react';
import { PRIZE_LADDER } from '../types';
import { Trophy, ShieldCheck, Sparkles, X, Info, Coins, Clock, Flame } from 'lucide-react';

interface PrizePointsModalProps {
  onClose: () => void;
  currentLevel?: number;
}

export const PrizePointsModal: React.FC<PrizePointsModalProps> = ({
  onClose,
  currentLevel = 1
}) => {
  return (
    <div
      id="prize-points-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="prize-points-modal"
        className="w-full max-w-3xl bg-slate-900 border-2 border-amber-500/50 rounded-3xl p-5 sm:p-7 shadow-2xl relative my-6 max-h-[90vh] flex flex-col text-slate-100"
      >
        <button
          id="close-prize-points-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-amber-500/20">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-lg sm:text-xl font-bold text-amber-300">
              List of Prize Points & Ladder Structure
            </h3>
            <p className="text-xs text-slate-400">
              Complete official KBC 16-level prize points, milestones (Padavs) & special features
            </p>
          </div>
        </div>

        {/* 1:1 Points Notice Banner */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center space-x-2.5 mb-4 text-xs text-amber-300">
          <Coins className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <div>
            <strong className="text-amber-200">1:1 Prize Money to Points Ratio:</strong>{' '}
            Every ₹1 won equals 1 Prize Point. Winning ₹10,000 awards 10,000 Points; reaching ₹7 Crore earns 7,00,00,000 Points!
          </div>
        </div>

        {/* Scrollable Ladder Table */}
        <div className="flex-grow overflow-y-auto space-y-1.5 pr-1 text-xs sm:text-sm">
          <div className="grid grid-cols-12 gap-2 px-3 py-2 rounded-lg bg-slate-950 text-slate-400 font-rajdhani font-bold text-[11px] uppercase tracking-wider">
            <span className="col-span-2 sm:col-span-1">Level</span>
            <span className="col-span-3 sm:col-span-3">Prize Money</span>
            <span className="col-span-3 sm:col-span-3">Prize Points (1:1)</span>
            <span className="col-span-2 sm:col-span-2">Timer</span>
            <span className="col-span-2 sm:col-span-3 text-right">Special Feature</span>
          </div>

          {PRIZE_LADDER.map((item) => {
            const isMilestone = item.isMilestone;
            const isMahaSawal = item.isMahaSawal;
            const timerLimit = item.level <= 5 ? '45s' : item.level <= 10 ? '60s' : '90s';

            let rowClass = 'bg-slate-950/40 border border-slate-800/80 hover:border-slate-700';
            if (item.level === 16) {
              rowClass = 'bg-gradient-to-r from-yellow-950/40 via-amber-950/30 to-slate-900 border-2 border-yellow-500/60 font-bold';
            } else if (item.level === 15) {
              rowClass = 'bg-gradient-to-r from-amber-950/40 to-slate-900 border border-amber-500/50 font-bold';
            } else if (item.level === 10) {
              rowClass = 'bg-gradient-to-r from-amber-950/30 to-slate-900 border border-amber-500/40';
            } else if (item.level === 5) {
              rowClass = 'bg-gradient-to-r from-amber-950/20 to-slate-900 border border-amber-500/30';
            }

            return (
              <div
                key={item.level}
                id={`prize-ladder-row-${item.level}`}
                className={`grid grid-cols-12 gap-2 items-center px-3 py-2 rounded-xl transition-all ${rowClass}`}
              >
                {/* Level */}
                <div className="col-span-2 sm:col-span-1 flex items-center space-x-1 font-rajdhani font-extrabold text-sm sm:text-base">
                  <span className={isMilestone ? 'text-amber-400' : 'text-slate-400'}>
                    Q{item.level}
                  </span>
                </div>

                {/* Prize */}
                <div className="col-span-3 sm:col-span-3 font-rajdhani font-bold text-slate-200">
                  {item.formatted}
                </div>

                {/* Points */}
                <div className="col-span-3 sm:col-span-3 font-rajdhani font-bold text-amber-400">
                  {item.formattedPoints}
                </div>

                {/* Timer */}
                <div className="col-span-2 sm:col-span-2 text-slate-400 text-xs flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{timerLimit}</span>
                </div>

                {/* Feature / Padav badge */}
                <div className="col-span-2 sm:col-span-3 flex justify-end items-center space-x-1">
                  {isMahaSawal && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold flex items-center space-x-1">
                      <Flame className="w-3 h-3 text-rose-400" />
                      <span className="hidden sm:inline">MAHA SAWAL</span>
                    </span>
                  )}
                  {item.level === 5 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold flex items-center space-x-1">
                      <span>📦</span>
                      <span className="hidden sm:inline">Super Sandook</span>
                    </span>
                  )}
                  {isMilestone && !isMahaSawal && item.level !== 5 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 font-bold flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-yellow-400" />
                      <span className="hidden sm:inline">Padav</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer with Rules */}
        <div className="pt-3 mt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <span>Padav 1: Q5 (₹10,000) • Padav 2: Q10 (₹3,20,000) • Padav 3: Q15 (₹1,00,00,000)</span>
          <button
            id="close-prize-points-modal-footer"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-rajdhani uppercase tracking-wider text-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
