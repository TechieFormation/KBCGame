import React, { useState, useEffect } from 'react';
import { ExpertAdvice } from '../types';
import { PhoneCall, CheckCircle, ShieldAlert, X } from 'lucide-react';

interface PhoneFriendModalProps {
  advice: ExpertAdvice;
  onClose: () => void;
}

export const PhoneFriendModal: React.FC<PhoneFriendModalProps> = ({
  advice,
  onClose
}) => {
  const [connecting, setConnecting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setConnecting(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      id="phone-friend-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div
        id="phone-friend-modal"
        className="w-full max-w-md bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-6 shadow-2xl relative"
      >
        <button
          id="close-expert-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {connecting ? (
          <div className="py-10 flex flex-col items-center justify-center space-y-4">
            <div className="relative p-4 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse">
              <PhoneCall className="w-8 h-8 animate-bounce" />
            </div>
            <p className="font-cinzel text-base text-amber-300">Activating Sanket Suchak (संकेत सूचक)...</p>
            <p className="text-xs text-slate-400">Consulting expert archives and clues...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-950 font-bold text-lg shadow-md">
                🧭
              </div>
              <div>
                <div className="text-[10px] text-amber-400 uppercase font-mono font-bold tracking-wider">
                  SANKET SUCHAK • संकेत सूचक
                </div>
                <h4 className="font-bold text-amber-300 text-sm sm:text-base">{advice.expertName}</h4>
                <p className="text-xs text-slate-400">{advice.expertTitle}</p>
              </div>
            </div>

            {/* Advice Bubble */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 text-slate-200 text-sm leading-relaxed relative">
              <span className="text-amber-400 font-bold mr-1">“</span>
              {advice.speech}
              <span className="text-amber-400 font-bold ml-1">”</span>
            </div>

            {/* Recommendation & Confidence Badge */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Recommended Option</span>
                <span className="font-rajdhani font-extrabold text-xl text-amber-400">
                  Option {advice.recommendedOption}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Expert Confidence</span>
                <div className="flex items-center justify-center space-x-1">
                  {advice.confidence >= 75 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-amber-400" />
                  )}
                  <span className={`font-rajdhani font-bold text-lg ${
                    advice.confidence >= 75 ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {advice.confidence}%
                  </span>
                </div>
              </div>
            </div>

            <button
              id="close-friend-advice-btn"
              onClick={onClose}
              className="mt-4 w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm font-rajdhani uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
            >
              Lock In My Decision
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
