import React from 'react';
import { AudiencePollResult } from '../types';
import { Users, X } from 'lucide-react';

interface AudiencePollModalProps {
  poll: AudiencePollResult;
  onClose: () => void;
}

export const AudiencePollModal: React.FC<AudiencePollModalProps> = ({
  poll,
  onClose
}) => {
  const options: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const highest = options.reduce((prev, curr) => (poll[curr] > poll[prev] ? curr : prev), 'A');

  return (
    <div
      id="audience-poll-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div
        id="audience-poll-modal"
        className="w-full max-w-md bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-6 shadow-2xl relative"
      >
        <button
          id="close-audience-poll-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-lg font-bold text-amber-300">Audience Board (ऑडियंस बोर्ड)</h3>
            <p className="text-xs text-slate-400">Live voting breakdown from 500 studio audience members</p>
          </div>
        </div>

        {/* Animated Bar Graph */}
        <div className="flex items-end justify-between gap-4 h-48 px-4 pb-2 border-b border-slate-800">
          {options.map((key) => {
            const pct = poll[key];
            const isHighest = key === highest;

            return (
              <div key={key} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className={`text-xs font-rajdhani font-bold mb-1 ${isHighest ? 'text-amber-400' : 'text-slate-400'}`}>
                  {pct}%
                </span>
                <div className="w-full bg-slate-800 rounded-t-lg overflow-hidden flex items-end h-36">
                  <div
                    className={`w-full transition-all duration-1000 ease-out rounded-t-lg ${
                      isHighest
                        ? 'bg-gradient-to-t from-amber-600 to-amber-400 shadow-lg shadow-amber-500/30'
                        : 'bg-gradient-to-t from-slate-700 to-slate-500'
                    }`}
                    style={{ height: `${Math.max(8, pct)}%` }}
                  />
                </div>
                <span
                  className={`mt-2 font-rajdhani font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center border ${
                    isHighest
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {key}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 text-center">
          <span className="font-semibold text-amber-400">Audience Consensus:</span> Option {highest} leads with {poll[highest]}% of the total votes!
        </div>

        <button
          id="confirm-poll-btn"
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm font-rajdhani uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
        >
          Return to Question
        </button>
      </div>
    </div>
  );
};
