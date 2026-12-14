import React from 'react';
import { PRIZE_LADDER, Language } from '../types';
import { ShieldCheck, Trophy, Sparkles, Flame, Coins, FileText } from 'lucide-react';

interface MoneyLadderProps {
  currentQuestionIndex: number; // 0-indexed (0 to 15)
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
  onOpenPrizePointsModal?: () => void;
  language?: Language;
}

export const MoneyLadder: React.FC<MoneyLadderProps> = ({
  currentQuestionIndex,
  isMobileDrawer = false,
  onCloseMobile,
  onOpenPrizePointsModal,
  language = 'en',
}) => {
  return (
    <div
      id="kbc-money-ladder-container"
      className={`flex flex-col bg-gradient-to-b from-[#051138] via-[#030c27] to-[#02071a] border-2 border-amber-500/40 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-2xl transition-all ${
        isMobileDrawer ? 'w-full max-h-[85vh] overflow-y-auto' : 'w-72 lg:w-80'
      }`}
    >
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-amber-500/30">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-amber-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-bold tracking-wider text-amber-300 uppercase font-rajdhani">
              {language === 'hi' ? 'धनराशि एवं अंक सीढ़ी' : 'Prize & Points Ladder'}
            </h2>
            <div className="flex items-center space-x-1 text-[10px] text-amber-400/80 font-rajdhani font-semibold">
              <Coins className="w-3 h-3 text-amber-400" />
              <span>{language === 'hi' ? '₹1 = 1 अंक (१:१ अनुपात)' : '₹1 = 1 Point (1:1 Ratio)'}</span>
            </div>
          </div>
        </div>
        {isMobileDrawer && (
          <button
            id="close-ladder-mobile-btn"
            onClick={onCloseMobile}
            className="px-2.5 py-1 text-xs font-semibold text-slate-300 bg-slate-800 rounded-lg hover:bg-slate-700 active:scale-95"
          >
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </button>
        )}
      </div>

      <div className="flex flex-col space-y-1 overflow-y-auto pr-0.5 max-h-[58vh]">
        {PRIZE_LADDER.map((item) => {
          const itemIndex = item.level - 1;
          const isCurrent = itemIndex === currentQuestionIndex;
          const isCompleted = itemIndex < currentQuestionIndex;
          const isCrorepati = item.level === 16;
          const isMahaSawal = item.isMahaSawal || item.level === 10;
          const isSuperSandook = item.level === 10; // Triggered at Q10 milestone

          let rowBg = 'text-slate-400 hover:bg-slate-800/40';
          let borderStyle = 'border-transparent';

          if (isCurrent) {
            rowBg = isMahaSawal 
              ? 'bg-gradient-to-r from-rose-600 via-amber-500 to-amber-600 text-slate-950 font-bold shadow-lg shadow-rose-500/30 scale-[1.02]'
              : 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-black shadow-lg shadow-amber-500/40 scale-[1.02]';
            borderStyle = 'border-amber-200';
          } else if (isCompleted) {
            rowBg = 'text-emerald-300/90 bg-emerald-950/20';
          } else if (isMahaSawal) {
            rowBg = 'text-rose-300 font-semibold bg-rose-950/30 border-rose-500/30';
          } else if (item.isMilestone) {
            rowBg = 'text-amber-300 font-bold bg-amber-950/30 border-amber-500/20';
          }

          const displayPrize = language === 'hi'
            ? item.level === 16 ? '₹७,००,००,०००' : item.level === 15 ? '₹१,००,००,०००' : item.formatted
            : item.formatted;

          return (
            <div
              key={item.level}
              id={`ladder-step-${item.level}`}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs transition-all duration-200 ${rowBg} ${borderStyle}`}
            >
              <div className="flex items-center space-x-1.5">
                <span
                  className={`w-5 font-rajdhani font-bold text-center ${
                    isCurrent ? 'text-slate-950' : item.isMilestone ? 'text-amber-400' : 'text-slate-500'
                  }`}
                >
                  {item.level}
                </span>

                {isMahaSawal && (
                  <span title={language === 'hi' ? 'महा सवाल - दूसरा पड़ाव' : 'MAHA SAWAL - High Stakes Milestone'}>
                    <Flame
                      className={`w-3.5 h-3.5 ${
                        isCurrent ? 'text-slate-950' : 'text-rose-400'
                      }`}
                    />
                  </span>
                )}

                {item.isMilestone && !isMahaSawal && (
                  <span title={language === 'hi' ? 'सुरक्षित पड़ाव' : 'Guaranteed Safety Milestone (Padav)'}>
                    <ShieldCheck
                      className={`w-3.5 h-3.5 ${
                        isCurrent ? 'text-slate-900' : 'text-amber-400'
                      }`}
                    />
                  </span>
                )}

                {isCrorepati && (
                  <Sparkles
                    className={`w-3.5 h-3.5 animate-spin ${
                      isCurrent ? 'text-slate-900' : 'text-yellow-300'
                    }`}
                  />
                )}
              </div>

              <div className="flex items-center space-x-1.5 font-rajdhani font-bold tracking-wide">
                <span>{displayPrize}</span>
                <span
                  className={`text-[10px] hidden sm:inline ${
                    isCurrent ? 'text-slate-900/80' : 'text-amber-400/70 font-normal'
                  }`}
                >
                  ({item.points >= 10000000 ? `${item.points / 10000000}Cr` : item.points >= 100000 ? `${item.points / 100000}L` : `${item.points / 1000}K`} pts)
                </span>
                {isCompleted && (
                  <span className="text-emerald-400 text-[10px] ml-0.5">✓</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Prize Points Info & Modal Trigger */}
      <div className="pt-2.5 mt-2 border-t border-amber-500/20 space-y-2">
        <button
          id="view-prize-points-breakdown-btn"
          onClick={onOpenPrizePointsModal}
          className="w-full flex items-center justify-center space-x-1.5 py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-rajdhani font-bold uppercase tracking-wider transition-all"
        >
          <FileText className="w-3.5 h-3.5 text-amber-400" />
          <span>{language === 'hi' ? 'पुरस्कार नियम एवं विवरण' : 'List of Prize Points & Rules'}</span>
        </button>

        <div className="text-[10px] text-slate-400 flex items-center justify-between">
          <span className="flex items-center space-x-1">
            <ShieldCheck className="w-3 h-3 text-amber-400" />
            <span>{language === 'hi' ? 'पड़ाव: Q5, Q10 और Q15' : 'Padav: Q5, Q10 & Q15'}</span>
          </span>
          <span className="text-rose-400 font-bold flex items-center space-x-0.5">
            <Flame className="w-2.5 h-2.5" />
            <span>{language === 'hi' ? 'महा सवाल: Q10' : 'Maha Sawal at Q10'}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
