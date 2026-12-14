import React, { useState, useEffect, useRef } from 'react';
import { SUPER_SANDOOK_QUESTIONS } from '../data/superSandookQuestions';
import { PlayerLifelines, LifelineType } from '../types';
import { AmitabhDoodle } from './AmitabhDoodle';
import { StudioAudience } from './StudioAudience';
import { sounds } from '../utils/audio';
import { amitabhHost } from '../utils/amitabhVoice';
import { 
  Sparkles, 
  Clock, 
  Check, 
  X, 
  Coins, 
  ArrowRight,
  Percent,
  Gift
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SuperSandookModalProps {
  currentLifelines: PlayerLifelines;
  onComplete: (bankedPoints: number, revivedLifeline?: LifelineType) => void;
}

export const SuperSandookModal: React.FC<SuperSandookModalProps> = ({
  currentLifelines,
  onComplete
}) => {
  // Stages: 'intro' -> 'rapid_fire' -> 'summary_decision'
  const [stage, setStage] = useState<'intro' | 'rapid_fire' | 'summary_decision'>('intro');
  const [timer, setTimer] = useState(60);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [sandookPoints, setSandookPoints] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [chosenOption, setChosenOption] = useState<'bank_points' | 'unlock_50_50'>('bank_points');
  const [speech, setSpeech] = useState(
    "Deviyo aur sajjano, Doosre Padav (₹5,00,000) ke baad samay hai SUPER SANDOOK ka! 60 seconds mein jitne chahein utne sawal kheliye!"
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const currentQ = SUPER_SANDOOK_QUESTIONS[questionIndex % SUPER_SANDOOK_QUESTIONS.length];

  // Start voice on load
  useEffect(() => {
    amitabhHost.superSandookIntro();
  }, []);

  const startRapidFire = () => {
    setStage('rapid_fire');
    setTimer(60);
    setQuestionIndex(0);
    setSandookPoints(0);
    setCorrectCount(0);
    setSpeech("Super Sandook shuru! Samay shuru hota hai ab! Tez gati se jawab dijiye!");

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          endRapidFire();
          return 0;
        }
        sounds.playTick(prev <= 10);
        return prev - 1;
      });
    }, 1000);
  };

  const endRapidFire = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setStage('summary_decision');
    sounds.playVictory();
  };

  // When stage reaches summary_decision, Amitabh speaks the results
  useEffect(() => {
    if (stage === 'summary_decision') {
      const dialogue = `Super Sandook samapt! Aapne jeete hain ${sandookPoints.toLocaleString('en-IN')} points! Ab aapke paas chunav hai: ya toh yeh points bank kijiye, ya paaiye shaktishali 50:50 lifeline!`;
      setSpeech(dialogue);
      amitabhHost.speak(dialogue);
    }
  }, [stage, sandookPoints]);

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    if (isAnswerRevealed) return;
    setSelectedOption(key);
    setIsAnswerRevealed(true);

    const isRight = key === currentQ.correctAnswer;
    if (isRight) {
      sounds.playCorrect();
      setSandookPoints((p) => p + 10000);
      setCorrectCount((c) => c + 1);
      confetti({
        particleCount: 20,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f59e0b', '#10b981']
      });
    } else {
      sounds.playWrong();
    }

    setTimeout(() => {
      setSelectedOption(null);
      setIsAnswerRevealed(false);
      setQuestionIndex((idx) => {
        const next = idx + 1;
        if (next >= SUPER_SANDOOK_QUESTIONS.length) {
          endRapidFire();
          return idx;
        }
        return next;
      });
    }, 850);
  };

  const handlePassQuestion = () => {
    if (isAnswerRevealed) return;
    setQuestionIndex((idx) => (idx + 1) % SUPER_SANDOOK_QUESTIONS.length);
  };

  const handleFinalChoice = () => {
    if (chosenOption === 'unlock_50_50') {
      amitabhHost.lifelineRevived('50:50');
      // Unlocks 50:50 lifeline, bank remaining points if any
      onComplete(0, 'fiftyFifty');
    } else {
      onComplete(sandookPoints);
    }
  };

  return (
    <div
      id="super-sandook-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="super-sandook-modal"
        className="w-full max-w-2xl bg-gradient-to-b from-slate-900 via-amber-950/30 to-slate-950 border-2 border-amber-500/70 rounded-3xl p-5 sm:p-7 shadow-2xl relative text-slate-100 overflow-hidden"
      >
        {/* Animated Studio Audience */}
        <StudioAudience state={stage === 'summary_decision' ? 'cheering' : stage === 'rapid_fire' ? 'tense' : 'idle'} />

        {/* Amitabh Bachchan Doodle */}
        <div className="w-full flex justify-center mb-2">
          <AmitabhDoodle
            mood={stage === 'summary_decision' ? 'celebrating' : 'speaking'}
            speechText={speech}
            size="sm"
          />
        </div>

        {/* STAGE 1: INTRO */}
        {stage === 'intro' && (
          <div className="flex flex-col items-center text-center space-y-4 py-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold font-rajdhani">
              <Gift className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>SUPER SANDOOK (सुपर संदूक) • 2ND PADAV REWARD</span>
            </div>

            <h2 className="font-cinzel text-xl sm:text-3xl font-extrabold text-amber-300">
              60 Seconds Rapid Fire Round!
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Answer as many rapid questions as you can in 60 seconds! Each correct answer earns <strong className="text-amber-400">10,000 Points</strong>. At the end, choose to <strong className="text-amber-300">Bank Points</strong> or unlock the prized <strong className="text-amber-300">50:50 Lifeline</strong>!
            </p>

            <button
              id="start-sandook-btn"
              onClick={startRapidFire}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-rajdhani font-extrabold text-base uppercase tracking-wider shadow-lg shadow-amber-500/30 active:scale-95 flex items-center space-x-2"
            >
              <span>START SUPER SANDOOK (60s)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* STAGE 2: RAPID FIRE PLAY */}
        {stage === 'rapid_fire' && (
          <div className="flex flex-col space-y-3">
            {/* Header: Timer and Live Points */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <Clock className={`w-5 h-5 ${timer <= 10 ? 'text-rose-500 animate-ping' : 'text-amber-400'}`} />
                <span className={`font-mono text-xl font-black ${timer <= 10 ? 'text-rose-400' : 'text-amber-300'}`}>
                  00:{timer < 10 ? `0${timer}` : timer}
                </span>
              </div>

              <div className="flex items-center space-x-2 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm font-bold font-rajdhani">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span>{sandookPoints.toLocaleString('en-IN')} PTS</span>
              </div>
            </div>

            {/* Question Text */}
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block mb-1">
                Q{questionIndex + 1}: {currentQ.category}
              </span>
              <p className="font-cinzel text-sm sm:text-base font-bold text-slate-100">
                {currentQ.question}
              </p>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(['A', 'B', 'C', 'D'] as const).map((key) => {
                const isSelected = selectedOption === key;
                const isCorrect = isAnswerRevealed && currentQ.correctAnswer === key;
                const isWrong = isAnswerRevealed && isSelected && currentQ.correctAnswer !== key;

                let optClass = 'bg-slate-950 border-slate-700 text-slate-200 hover:border-amber-400 hover:bg-slate-800';
                if (isCorrect) {
                  optClass = 'bg-emerald-600 border-emerald-300 text-white font-bold';
                } else if (isWrong) {
                  optClass = 'bg-rose-600 border-rose-300 text-white font-bold';
                }

                return (
                  <button
                    key={key}
                    id={`sandook-opt-${key}`}
                    onClick={() => handleSelectOption(key)}
                    disabled={isAnswerRevealed}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all text-left active:scale-95 ${optClass}`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded bg-black/40 flex items-center justify-center font-rajdhani font-bold text-xs">
                        {key}
                      </span>
                      <span>{currentQ.options[key]}</span>
                    </span>
                    {isCorrect && <Check className="w-4 h-4 text-white" />}
                    {isWrong && <X className="w-4 h-4 text-white" />}
                  </button>
                );
              })}
            </div>

            {/* Skip / Pass */}
            <div className="flex justify-end pt-1">
              <button
                id="sandook-pass-btn"
                onClick={handlePassQuestion}
                disabled={isAnswerRevealed}
                className="px-3 py-1 rounded-lg text-xs font-rajdhani font-bold text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-800"
              >
                Pass / Next Question ➔
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: SUMMARY & DECISION (Either Points Earn or 50:50 Lifeline) */}
        {stage === 'summary_decision' && (
          <div className="flex flex-col space-y-4 text-center py-2 animate-fadeIn">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SUPER SANDOOK COMPLETE!</span>
              </div>
              <h3 className="font-cinzel text-xl sm:text-2xl font-extrabold text-amber-300">
                You Won {sandookPoints.toLocaleString('en-IN')} Points!
              </h3>
              <p className="text-xs text-slate-300">
                Answered {correctCount} rapid questions correctly (₹10,000 / 10,000 PTS each)
              </p>
            </div>

            {/* The 2 User Choices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {/* Choice 1: Bank Points */}
              <div
                onClick={() => setChosenOption('bank_points')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  chosenOption === 'bank_points'
                    ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Coins className="w-5 h-5 text-amber-400" />
                    <h4 className="font-rajdhani font-bold text-base text-slate-100">
                      Bank Points
                    </h4>
                  </div>
                  <input
                    type="radio"
                    name="sandook-choice"
                    checked={chosenOption === 'bank_points'}
                    onChange={() => setChosenOption('bank_points')}
                    className="accent-amber-500 w-4 h-4 cursor-pointer"
                  />
                </div>
                <p className="text-xs text-slate-300">
                  Keep all <strong className="text-amber-300">+{sandookPoints.toLocaleString('en-IN')} Prize Points</strong> added directly into your final score and prize money balance.
                </p>
              </div>

              {/* Choice 2: Unlock 50:50 Lifeline */}
              <div
                onClick={() => setChosenOption('unlock_50_50')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  chosenOption === 'unlock_50_50'
                    ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Percent className="w-5 h-5 text-amber-400" />
                    <h4 className="font-rajdhani font-bold text-base text-slate-100">
                      Unlock 50:50 Lifeline
                    </h4>
                  </div>
                  <input
                    type="radio"
                    name="sandook-choice"
                    checked={chosenOption === 'unlock_50_50'}
                    onChange={() => setChosenOption('unlock_50_50')}
                    className="accent-amber-500 w-4 h-4 cursor-pointer"
                  />
                </div>
                <p className="text-xs text-slate-300">
                  Trade for the ultimate <strong className="text-amber-300">50:50 Lifeline</strong> to eliminate two incorrect options for the 1 Crore & 7 Crore rounds!
                </p>
              </div>
            </div>

            {/* Confirm Decision button */}
            <div className="pt-2 flex justify-center">
              <button
                id="confirm-sandook-decision-btn"
                onClick={handleFinalChoice}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-rajdhani font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-lg shadow-amber-500/30 hover:brightness-110 active:scale-95 flex items-center space-x-2"
              >
                <span>CONFIRM CHOICE & PROCEED TO QUESTION 11</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
