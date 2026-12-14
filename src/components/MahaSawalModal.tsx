import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { MAHA_SAWAL_QUESTIONS } from '../data/mahaSawalQuestions';
import { AmitabhDoodle } from './AmitabhDoodle';
import { StudioAudience } from './StudioAudience';
import { amitabhHost } from '../utils/amitabhVoice';
import { sounds } from '../utils/audio';
import { Sparkles, Shuffle, ShieldCheck, Check, X, ArrowRight, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MahaSawalModalProps {
  isOpen: boolean;
  onComplete: (wonMahaFlip: boolean) => void;
}

export const MahaSawalModal: React.FC<MahaSawalModalProps> = ({
  isOpen,
  onComplete
}) => {
  const [question, setQuestion] = useState<Question>(MAHA_SAWAL_QUESTIONS[0]);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [speech, setSpeech] = useState(
    "Pehla Padav paar ho gaya hai! Aur ab samay hai MAHA SAWAL ka! Agar sahi uttar diya, toh aap jeetenge MAHA FLIP lifeline!"
  );

  useEffect(() => {
    if (isOpen) {
      // Pick a random Maha Sawal
      const randomQ = MAHA_SAWAL_QUESTIONS[Math.floor(Math.random() * MAHA_SAWAL_QUESTIONS.length)];
      setQuestion(randomQ);
      setSelectedOption(null);
      setIsLocked(false);
      setIsRevealed(false);
      setIsCorrect(null);
      setSpeech(
        "Pehla Padav paar ho gaya hai! Aur ab samay hai MAHA SAWAL ka! Agar sahi uttar diya, toh aap jeetenge MAHA FLIP lifeline!"
      );

      amitabhHost.mahaSawalAlert();
      sounds.playStart();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (isLocked) return;
    sounds.playClick();
    setSelectedOption(opt);
  };

  const handleLockAnswer = () => {
    if (!selectedOption || isLocked) return;
    setIsLocked(true);
    sounds.playLock();
    amitabhHost.lockAnswer(selectedOption);

    setTimeout(() => {
      const correct = selectedOption === question.correctAnswer;
      setIsCorrect(correct);
      setIsRevealed(true);

      if (correct) {
        sounds.playCorrect();
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        const dialogue = "Adbhut! Shandaar! Maha Sawal ka bilkul sahi uttar! Aapne jeet li hai 'MAHA FLIP' lifeline!";
        setSpeech(dialogue);
        amitabhHost.speak(dialogue);
      } else {
        sounds.playWrong();
        const dialogue = `Afsoos... galat uttar! Sahi uttar tha option ${question.correctAnswer}. Lekin aapka pehla padav ₹25,000 surakshit hai!`;
        setSpeech(dialogue);
        amitabhHost.speak(dialogue);
      }
    }, 2000);
  };

  return (
    <div
      id="maha-sawal-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="maha-sawal-modal"
        className="w-full max-w-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 border-2 border-yellow-500/70 rounded-3xl p-5 sm:p-7 shadow-2xl relative my-auto flex flex-col text-slate-100"
      >
        {/* Animated Studio Audience Background */}
        <StudioAudience state={isRevealed && isCorrect ? 'cheering' : isLocked ? 'tense' : 'idle'} />

        {/* Grand Gold Header */}
        <div className="flex items-center justify-between border-b border-yellow-500/30 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-md">
              <Flame className="w-5 h-5 fill-slate-950 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-cinzel text-lg sm:text-xl font-extrabold text-amber-300 tracking-wider">
                  MAHA SAWAL (महा सवाल)
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/40">
                  AFTER 1ST PADAV
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Correct answer unlocks the <span className="text-amber-300 font-bold">Maha Flip</span> Lifeline!
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold font-rajdhani">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>₹25,000 SAFE</span>
          </div>
        </div>

        {/* Amitabh Bachchan Interactive Doodle Host */}
        <div className="w-full flex justify-center mb-3">
          <AmitabhDoodle
            mood={isRevealed && isCorrect ? 'celebrating' : isLocked ? 'locking' : 'speaking'}
            speechText={speech}
            size="md"
          />
        </div>

        {/* Reward Showcase Banner */}
        <div className="w-full p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
              <Shuffle className="w-4 h-4" />
            </span>
            <span className="text-xs text-slate-200">
              Reward: <strong className="text-amber-300 font-rajdhani text-sm uppercase">MAHA FLIP LIFELINE</strong>
            </span>
          </div>
          <span className="text-[10px] text-slate-400">Zero risk to guaranteed ₹25,000</span>
        </div>

        {/* Question Text */}
        <div className="w-full p-4 rounded-2xl bg-slate-950/80 border border-slate-700/80 mb-4 text-center">
          <span className="text-[11px] font-mono text-amber-400 uppercase tracking-widest block mb-1">
            {question.category}
          </span>
          <p className="font-cinzel text-sm sm:text-base font-bold text-slate-100">
            {question.question}
          </p>
        </div>

        {/* 4 Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
          {(['A', 'B', 'C', 'D'] as const).map((key) => {
            const isSelected = selectedOption === key;
            const isAnswerKey = question.correctAnswer === key;

            return (
              <button
                key={key}
                disabled={isLocked}
                onClick={() => handleSelectOption(key)}
                className={`p-3 rounded-2xl border text-left flex items-center transition-all duration-200 active:scale-95 ${
                  isRevealed
                    ? isAnswerKey
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/20'
                      : isSelected
                      ? 'bg-rose-950/80 border-rose-500 text-rose-200'
                      : 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-50'
                    : isSelected
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/30 scale-102'
                    : 'bg-slate-950/70 border-slate-700 hover:border-amber-400/60 text-slate-200 hover:bg-slate-800'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs mr-3 flex-shrink-0 border ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-slate-400 border-slate-700'
                  }`}
                >
                  {key}
                </span>
                <span className="text-xs sm:text-sm font-medium">{question.options[key]}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        {!isRevealed ? (
          <div className="flex justify-end">
            <button
              id="lock-maha-sawal-btn"
              disabled={!selectedOption || isLocked}
              onClick={handleLockAnswer}
              className={`px-6 py-2.5 rounded-xl font-rajdhani font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                selectedOption && !isLocked
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/30 cursor-pointer animate-pulse'
                  : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
              }`}
            >
              LOCK MAHA SAWAL
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between pt-2 border-t border-slate-800 animate-fadeIn">
            <div className="text-xs">
              {isCorrect ? (
                <span className="text-emerald-400 font-bold flex items-center">
                  <Check className="w-4 h-4 mr-1" />
                  Maha Flip Lifeline Unlocked!
                </span>
              ) : (
                <span className="text-slate-400">
                  Safe haven maintained at ₹25,000.
                </span>
              )}
            </div>

            <button
              id="continue-after-maha-sawal-btn"
              onClick={() => onComplete(!!isCorrect)}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-1.5 shadow-md shadow-amber-500/30 hover:brightness-110 active:scale-95"
            >
              <span>CONTINUE TO QUESTION 6</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
