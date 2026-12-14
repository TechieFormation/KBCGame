import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, RotateCcw, Share2, Sparkles, X } from 'lucide-react';
import { sounds } from '../utils/audio';

interface KbcChequeModalProps {
  playerName: string;
  prizeMoney: number;
  formattedPrize: string;
  prizePoints?: number;
  questionsCleared: number;
  achievements?: string[];
  onPlayAgain: () => void;
  onViewLeaderboard: () => void;
  onClose?: () => void;
  onGoHome?: () => void;
  language?: 'en' | 'hi';
}

export const KbcChequeModal: React.FC<KbcChequeModalProps> = ({
  playerName,
  prizeMoney,
  formattedPrize,
  prizePoints,
  questionsCleared,
  achievements = [],
  onPlayAgain,
  onViewLeaderboard,
  onClose,
  onGoHome,
  language = 'en'
}) => {
  const pointsTotal = prizePoints !== undefined ? prizePoints : prizeMoney;

  useEffect(() => {
    sounds.playVictory();

    // Trigger celebration confetti
    const duration = 3.5 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#f59e0b', '#10b981', '#fbbf24', '#38bdf8']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#f59e0b', '#10b981', '#fbbf24', '#38bdf8']
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const convertPrizeToWords = (prize: number): string => {
    if (language === 'hi') {
      if (prize >= 70000000) return 'सात करोड़ रुपये मात्र';
      if (prize >= 10000000) return 'एक करोड़ रुपये मात्र';
      if (prize >= 5000000) return 'पचास लाख रुपये मात्र';
      if (prize >= 2500000) return 'पच्चीस लाख रुपये मात्र';
      if (prize >= 1250000) return 'साढ़े बारह लाख रुपये मात्र';
      if (prize >= 640000) return 'छह लाख चालीस हज़ार रुपये मात्र';
      if (prize >= 320000) return 'तीन लाख बीस हज़ार रुपये मात्र';
      if (prize >= 160000) return 'एक लाख साठ हज़ार रुपये मात्र';
      if (prize >= 80000) return 'अस्सी हज़ार रुपये मात्र';
      if (prize >= 40000) return 'चालीस हज़ार रुपये मात्र';
      if (prize >= 20000) return 'बीस हज़ार रुपये मात्र';
      if (prize >= 10000) return 'दस हज़ार रुपये मात्र';
      if (prize >= 5000) return 'पाँच हज़ार रुपये मात्र';
      if (prize >= 3000) return 'तीन हज़ार रुपये मात्र';
      if (prize >= 2000) return 'दो हज़ार रुपये मात्र';
      if (prize >= 1000) return 'एक हज़ार रुपये मात्र';
      return 'शून्य रुपये (मानद सहभागिता)';
    }
    if (prize >= 70000000) return 'Seven Crore Rupees Only';
    if (prize >= 10000000) return 'One Crore Rupees Only';
    if (prize >= 5000000) return 'Fifty Lakh Rupees Only';
    if (prize >= 2500000) return 'Twenty Five Lakh Rupees Only';
    if (prize >= 1250000) return 'Twelve Lakh Fifty Thousand Rupees Only';
    if (prize >= 640000) return 'Six Lakh Forty Thousand Rupees Only';
    if (prize >= 320000) return 'Three Lakh Twenty Thousand Rupees Only';
    if (prize >= 160000) return 'One Lakh Sixty Thousand Rupees Only';
    if (prize >= 80000) return 'Eighty Thousand Rupees Only';
    if (prize >= 40000) return 'Forty Thousand Rupees Only';
    if (prize >= 20000) return 'Twenty Thousand Rupees Only';
    if (prize >= 10000) return 'Ten Thousand Rupees Only';
    if (prize >= 5000) return 'Five Thousand Rupees Only';
    if (prize >= 3000) return 'Three Thousand Rupees Only';
    if (prize >= 2000) return 'Two Thousand Rupees Only';
    if (prize >= 1000) return 'One Thousand Rupees Only';
    return 'Zero Rupees (Honorary Participation)';
  };

  const isCrorepati = prizeMoney >= 10000000;

  return (
    <div
      id="kbc-cheque-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="kbc-cheque-modal"
        className="w-full max-w-2xl bg-gradient-to-b from-[#06123a] via-[#040c28] to-[#02071a] border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl relative my-8"
      >
        {onClose && (
          <button
            id="close-cheque-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Celebration Banner */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold mb-2">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>
              {isCrorepati
                ? language === 'hi'
                  ? 'ऐतिहासिक करोड़पति विजय!'
                  : 'HISTORIC CROREPATI VICTORY!'
                : language === 'hi'
                ? 'हॉटसीट यात्रा पर हार्दिक बधाई!'
                : 'CONGRATULATIONS ON YOUR HOTSEAT JOURNEY!'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-rajdhani tracking-wide kbc-gold-glow">
            {playerName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {language === 'hi'
              ? `16 में से ${questionsCleared} सवालों का सही उत्तर दिया`
              : `Cleared ${questionsCleared} of 16 challenging questions`}
          </p>
        </div>

        {/* Ceremonial Bank Cheque Card */}
        <div
          id="kbc-bank-cheque"
          className="relative bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 text-slate-900 rounded-2xl p-5 sm:p-7 border-2 border-amber-600 shadow-xl overflow-hidden select-none"
        >
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Trophy className="w-72 h-72 text-amber-900" />
          </div>

          {/* Cheque Header */}
          <div className="flex items-center justify-between border-b border-amber-800/20 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-amber-800" />
              <div>
                <h4 className="font-rajdhani font-bold text-xs sm:text-sm tracking-wider text-amber-950">
                  {language === 'hi' ? 'कौन बनेगा करोड़पति' : 'KAUN BANEGA CROREPATI'}
                </h4>
                <p className="text-[9px] text-amber-800/80 uppercase">
                  {language === 'hi' ? 'आधिकारिक लाइव गेम शो शाखा' : 'Official Live Game Show Branch'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-amber-800 block">
                {language === 'hi' ? 'दिनांक / Date' : 'Date'}
              </span>
              <span className="font-rajdhani font-bold text-xs sm:text-sm text-amber-950">
                {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            </div>
          </div>

          {/* Payee and Amount in words */}
          <div className="space-y-3 mb-4 text-xs sm:text-sm">
            <div className="flex items-baseline border-b border-dashed border-amber-800/40 pb-1">
              <span className="font-semibold text-amber-900 w-16 sm:w-20 text-[11px] uppercase">
                {language === 'hi' ? 'अदा करें / Pay' : 'Pay'}
              </span>
              <span className="font-bold text-slate-950 font-rajdhani text-sm sm:text-base flex-grow px-2">
                {playerName}
              </span>
              <span className="text-amber-800 text-[11px]">
                {language === 'hi' ? 'या धारक को / Or Bearer' : 'Or Bearer'}
              </span>
            </div>

            <div className="flex items-baseline border-b border-dashed border-amber-800/40 pb-1">
              <span className="font-semibold text-amber-900 w-16 sm:w-20 text-[11px] uppercase">
                {language === 'hi' ? 'रुपये / Rupees' : 'Rupees'}
              </span>
              <span className="font-serif italic text-amber-950 flex-grow px-2 text-xs sm:text-sm">
                {convertPrizeToWords(prizeMoney)}
              </span>
            </div>
          </div>

          {/* Numerical Box and Signatory */}
          <div className="flex items-end justify-between pt-2">
            <div className="bg-amber-200/80 border-2 border-amber-800/60 rounded-xl px-4 py-2 shadow-inner">
              <span className="text-[10px] uppercase font-bold text-amber-900 block">
                {language === 'hi' ? 'पुरस्कार राशि एवं अंक' : 'Prize Money & Points (1:1)'}
              </span>
              <span className="font-rajdhani font-extrabold text-xl sm:text-2xl text-amber-950 tracking-wider">
                {formattedPrize}
              </span>
              <span className="text-[11px] font-rajdhani font-bold text-amber-900 block">
                {pointsTotal.toLocaleString('en-IN')} {language === 'hi' ? 'अंक अर्जित' : 'Points Won'}
              </span>
            </div>

            <div className="text-center">
              <div className="font-serif italic text-amber-950 text-xs sm:text-sm pb-1 font-bold border-b border-amber-800/30">
                अमिताभ बच्चन (Amitabh Bachchan)
              </div>
              <span className="text-[9px] uppercase tracking-wider text-amber-800 block mt-0.5">
                {language === 'hi' ? 'अधिकृत हस्ताक्षरकर्ता' : 'Authorized Signatory'}
              </span>
            </div>
          </div>
        </div>

        {/* Milestone Achievements Earned */}
        {achievements.length > 0 && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-amber-500/30">
            <span className="text-[11px] font-rajdhani font-bold uppercase tracking-wider text-amber-400 block mb-1.5">
              {language === 'hi' ? 'अर्जित उपलब्धियां (Achievements):' : 'Milestones & Achievements Unlocked:'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {achievements.map((ach) => (
                <span
                  key={ach}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 font-rajdhani flex items-center space-x-1"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>{ach}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons: Play Again, Home, Hall of Fame */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-6">
          <button
            id="play-again-btn"
            onClick={onPlayAgain}
            className="flex items-center justify-center space-x-2 py-3 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm font-rajdhani uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{language === 'hi' ? 'फिर से खेलें (Play Again)' : 'Play Again'}</span>
          </button>

          {onGoHome && (
            <button
              id="cheque-home-btn"
              onClick={onGoHome}
              className="flex items-center justify-center space-x-2 py-3 px-3 rounded-xl bg-[#071948] hover:bg-[#0a2366] text-amber-300 border border-amber-500/40 font-bold text-xs sm:text-sm font-rajdhani uppercase tracking-wider active:scale-95 transition-all"
            >
              <span>{language === 'hi' ? 'मुख्य पृष्ठ (Home)' : 'Back to Home'}</span>
            </button>
          )}

          <button
            id="view-leaderboard-btn"
            onClick={onViewLeaderboard}
            className="flex items-center justify-center space-x-2 py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 font-bold text-xs sm:text-sm font-rajdhani uppercase tracking-wider active:scale-95 transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>{language === 'hi' ? 'हॉल ऑफ फेम' : 'Hall of Fame'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
