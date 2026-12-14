import React from 'react';
import { PlayerLifelines, LifelineType, Language } from '../types';
import { Users, Compass, Shuffle, Percent, Lock } from 'lucide-react';

interface LifelineBarProps {
  lifelines: PlayerLifelines;
  disabled: boolean;
  onUseLifeline: (type: LifelineType) => void;
  activeLifeline?: LifelineType | null;
  language?: Language;
}

export const LifelineBar: React.FC<LifelineBarProps> = ({
  lifelines,
  disabled,
  onUseLifeline,
  activeLifeline,
  language = 'en',
}) => {
  const lifelineConfigs: {
    type: LifelineType;
    label: string;
    subLabel: string;
    description: string;
    icon: React.ReactNode;
    available: boolean;
    isDefault: boolean;
    unlockHint?: string;
  }[] = [
    {
      type: 'audienceBoard',
      label: language === 'hi' ? 'ऑडियंस पोल' : 'Audience Poll',
      subLabel: language === 'hi' ? 'जनता की राय' : 'Studio Audience Vote',
      description: 'Consult live studio audience voting poll',
      icon: <Users className="w-4 h-4" />,
      available: !!lifelines.audienceBoard,
      isDefault: true
    },
    {
      type: 'sanketSuchak',
      label: language === 'hi' ? 'संकेत सूचक' : 'Sanket Suchak',
      subLabel: language === 'hi' ? 'विशेषज्ञ संकेत' : 'Expert Hint & Clue',
      description: 'Expert intellectual clue & guidance',
      icon: <Compass className="w-4 h-4" />,
      available: !!lifelines.sanketSuchak,
      isDefault: true
    },
    {
      type: 'mahaFlip',
      label: language === 'hi' ? 'महा फ्लिप' : 'Maha Flip',
      subLabel: language === 'hi' ? 'सवाल बदलें' : 'Switch Question',
      description: 'Replace question with a brand new one',
      icon: <Shuffle className="w-4 h-4" />,
      available: !!lifelines.mahaFlip,
      isDefault: false,
      unlockHint: language === 'hi' ? 'महा सवाल (Q10) में अर्जित' : 'Won in Maha Sawal (Q10)'
    },
    {
      type: 'fiftyFifty',
      label: '50:50',
      subLabel: language === 'hi' ? 'दो गलत विकल्प हटाएं' : 'Eliminate 2 Wrong',
      description: 'Eliminates two incorrect options',
      icon: <Percent className="w-4 h-4" />,
      available: !!lifelines.fiftyFifty,
      isDefault: false,
      unlockHint: language === 'hi' ? 'सुपर संदूक (Q10) में अनलॉक' : 'Unlocked in Super Sandook'
    }
  ];

  return (
    <div id="kbc-lifeline-bar" className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
      {lifelineConfigs.map((item) => {
        const isCurrentlyActive = activeLifeline === item.type;
        const isClickable = item.available && !disabled;

        return (
          <button
            key={item.type}
            id={`lifeline-btn-${item.type}`}
            type="button"
            disabled={!isClickable}
            onClick={() => onUseLifeline(item.type)}
            title={`${item.label} (${item.subLabel}) - ${item.description}${
              !item.available && item.unlockHint ? ` • [${item.unlockHint}]` : ''
            }`}
            className={`group relative flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border-2 select-none ${
              !item.available
                ? 'bg-[#030922]/70 border-slate-800 text-slate-500 cursor-not-allowed opacity-70'
                : isCurrentlyActive
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-200 shadow-xl shadow-amber-500/50 scale-105 animate-pulse font-bold'
                : isClickable
                ? 'bg-gradient-to-r from-[#05133d] to-[#081d5a] text-amber-300 border-amber-500/40 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 cursor-pointer'
                : 'bg-[#040e2d] border-slate-700/50 text-slate-400 cursor-not-allowed'
            }`}
          >
            {/* Icon */}
            <span
              className={`p-1 rounded-lg ${
                !item.available
                  ? 'bg-slate-800/60 text-slate-500'
                  : isCurrentlyActive
                  ? 'bg-amber-600 text-slate-950'
                  : 'bg-amber-500/20 text-amber-300 group-hover:bg-amber-500/30'
              }`}
            >
              {!item.available && !item.isDefault ? (
                <Lock className="w-3.5 h-3.5 text-amber-400/50" />
              ) : (
                item.icon
              )}
            </span>

            {/* Labels */}
            <div className="flex flex-col items-start leading-tight">
              <span className="font-rajdhani font-bold tracking-wide text-xs sm:text-sm">
                {item.label}
              </span>
              <span className="text-[9px] text-slate-400 font-sans -mt-0.5 hidden sm:inline">
                {item.available ? item.subLabel : item.unlockHint || (language === 'hi' ? 'समाप्त' : 'Exhausted')}
              </span>
            </div>

            {/* Status indicator badge */}
            {item.available ? (
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400 ml-0.5" />
            ) : !item.isDefault ? (
              <span className="text-[8px] font-mono uppercase px-1 py-0.2 rounded bg-amber-500/10 text-amber-400/80 border border-amber-500/20 ml-1">
                {language === 'hi' ? 'लॉक' : 'LOCKED'}
              </span>
            ) : (
              <span className="text-[8px] font-mono uppercase px-1 py-0.2 rounded bg-rose-500/10 text-rose-400/80 border border-rose-500/20 ml-1">
                {language === 'hi' ? 'प्रयुक्त' : 'USED'}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
