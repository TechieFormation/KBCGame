import React from 'react';
import { Users, Sparkles } from 'lucide-react';

export type AudienceState = 'idle' | 'clapping' | 'cheering' | 'tense' | 'voting';

interface StudioAudienceProps {
  state?: AudienceState;
  showLightBeams?: boolean;
  className?: string;
}

export const StudioAudience: React.FC<StudioAudienceProps> = ({
  state = 'idle',
  showLightBeams = true,
  className = ''
}) => {
  const isClapping = state === 'clapping' || state === 'cheering';
  const isVoting = state === 'voting';
  const isTense = state === 'tense';

  return (
    <div
      id="kbc-studio-audience-arena"
      className={`relative w-full overflow-hidden select-none pointer-events-none ${className}`}
    >
      {/* Studio Ceiling Truss & Moving Spotlights */}
      {showLightBeams && (
        <div className="absolute inset-0 overflow-hidden z-0">
          {/* Left sweeping beam */}
          <div
            className={`absolute top-0 -left-10 w-48 sm:w-72 h-[120%] bg-gradient-to-b from-amber-400/20 via-blue-500/10 to-transparent transform -rotate-25 origin-top-left blur-xl transition-all duration-1000 ${
              isClapping ? 'animate-pulse opacity-80' : isTense ? 'opacity-20' : 'opacity-40'
            }`}
          />
          {/* Right sweeping beam */}
          <div
            className={`absolute top-0 -right-10 w-48 sm:w-72 h-[120%] bg-gradient-to-b from-amber-400/20 via-blue-500/10 to-transparent transform rotate-25 origin-top-right blur-xl transition-all duration-1000 ${
              isClapping ? 'animate-pulse opacity-80' : isTense ? 'opacity-20' : 'opacity-40'
            }`}
          />
          {/* Central Hotseat Spotlight Cone */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-64 sm:w-96 h-full bg-gradient-to-b from-amber-300/15 via-blue-600/5 to-transparent blur-2xl transition-opacity duration-700 ${
              isTense ? 'opacity-90' : 'opacity-50'
            }`}
          />
        </div>
      )}

      {/* Tiered Audience Seating Rows */}
      <div className="relative z-10 w-full flex flex-col items-center justify-end pt-4 pb-1">
        {/* Tier 3 (Back Row - Distant silhouettes with glowing light sticks) */}
        <div className="w-full flex justify-around px-4 sm:px-12 opacity-40 scale-75 sm:scale-90 -mb-2">
          {[...Array(14)].map((_, i) => (
            <div key={`tier3-${i}`} className="flex flex-col items-center">
              {/* Audience Head & Shoulders Silhouette */}
              <div className="w-4 h-4 rounded-full bg-slate-800 border border-slate-700/60 relative">
                {/* Glowing studio wristband / voting device */}
                <div
                  className={`absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full ${
                    isVoting
                      ? 'bg-amber-400 animate-ping'
                      : isClapping
                      ? 'bg-emerald-400 animate-pulse'
                      : i % 2 === 0
                      ? 'bg-blue-400'
                      : 'bg-amber-500'
                  }`}
                />
              </div>
              <div className="w-7 h-4 bg-slate-900 rounded-t-lg -mt-1" />
            </div>
          ))}
        </div>

        {/* Tier 2 (Middle Row - Closer silhouettes) */}
        <div className="w-full flex justify-around px-2 sm:px-8 opacity-65 -mb-2">
          {[...Array(12)].map((_, i) => (
            <div
              key={`tier2-${i}`}
              className={`flex flex-col items-center transition-transform duration-300 ${
                isClapping && i % 2 === 0 ? '-translate-y-1' : ''
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-600/70 relative">
                {/* Voting device */}
                <div
                  className={`absolute -bottom-1 -right-1 w-2 h-2 rounded-full ${
                    isVoting
                      ? 'bg-amber-300 animate-ping'
                      : isClapping
                      ? 'bg-yellow-400 animate-bounce'
                      : 'bg-indigo-400'
                  }`}
                />
              </div>
              <div className="w-9 h-5 bg-slate-900 border-t border-slate-700/40 rounded-t-xl -mt-1 flex justify-center">
                {/* Clapping hands representation */}
                {isClapping && (
                  <span className="text-[9px] -mt-2 animate-bounce">👏</span>
                )}
                {isVoting && (
                  <span className="text-[8px] -mt-1 text-amber-300 font-mono font-bold animate-pulse">
                    [VOTE]
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tier 1 (Front Row - Immediate Studio Spectators) */}
        <div className="w-full flex justify-between sm:justify-around px-1 sm:px-6 z-20">
          {[...Array(10)].map((_, i) => (
            <div
              key={`tier1-${i}`}
              className={`flex flex-col items-center transition-all duration-300 ${
                isClapping ? (i % 2 === 0 ? '-translate-y-1.5' : '-translate-y-0.5') : ''
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-600 relative shadow-md">
                {/* Glowing VIP Spectator Wristband */}
                <div
                  className={`absolute bottom-0 right-0 w-2 h-2 rounded-full shadow-lg ${
                    isVoting
                      ? 'bg-amber-400 animate-ping shadow-amber-400'
                      : isClapping
                      ? 'bg-yellow-300 animate-pulse shadow-yellow-300'
                      : i % 3 === 0
                      ? 'bg-blue-500'
                      : 'bg-amber-400/80'
                  }`}
                />
              </div>
              <div className="w-12 h-6 bg-slate-950 border-t-2 border-slate-800 rounded-t-2xl -mt-1 flex items-center justify-center shadow-lg">
                {isClapping && (
                  <span className="text-xs -mt-3 animate-bounce">👏</span>
                )}
                {isVoting && (
                  <div className="w-3 h-4 bg-slate-800 border border-amber-400 rounded -mt-2 animate-pulse flex items-center justify-center">
                    <span className="text-[7px] text-amber-300 font-bold">1</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Studio Atmosphere Banner */}
      <div className="w-full flex items-center justify-between px-4 py-1 bg-gradient-to-r from-transparent via-slate-950/80 to-transparent border-t border-slate-800/80 text-[10px] text-slate-400">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-rajdhani font-bold tracking-wider text-slate-300">LIVE STUDIO AUDIENCE</span>
          <span className="text-slate-500">• 250 In Arena</span>
        </div>

        <div className="flex items-center space-x-2 text-[10px]">
          {isVoting && (
            <span className="text-amber-400 font-semibold flex items-center animate-pulse">
              <Sparkles className="w-3 h-3 mr-1" />
              Audience Voting Keypads Active
            </span>
          )}
          {isClapping && (
            <span className="text-emerald-400 font-semibold flex items-center">
              Audience Applauding 👏
            </span>
          )}
          {isTense && (
            <span className="text-amber-300/80 italic">
              Audience In Anticipation...
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
