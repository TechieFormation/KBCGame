import React from 'react';
import { Question, AudiencePollResult, Language } from '../types';
import { Check, X, Lock, Flame, Sparkles } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  onSelectOption: (option: 'A' | 'B' | 'C' | 'D') => void;
  eliminatedOptions: ('A' | 'B' | 'C' | 'D')[];
  isLocked: boolean;
  isRevealed: boolean;
  audiencePoll?: AudiencePollResult | null;
  disabled: boolean;
  playerTwoSelection?: 'A' | 'B' | 'C' | 'D' | null;
  language?: Language;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
  eliminatedOptions,
  isLocked,
  isRevealed,
  audiencePoll,
  disabled,
  playerTwoSelection,
  language = 'en',
}) => {
  const optionsKeys: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const isMahaSawal = question.level === 10 || question.isMahaSawal;
  const pointsVal = question.points || question.prize;

  const currentQuestionText = language === 'hi' && question.questionHi ? question.questionHi : question.question;
  const currentCategory = language === 'hi' && question.categoryHi ? question.categoryHi : question.category;
  const currentPrize = language === 'hi' && question.formattedPrizeHi ? question.formattedPrizeHi : question.formattedPrize;
  const currentExplanation = language === 'hi' && question.explanationHi ? question.explanationHi : question.explanation;

  const getOptionText = (key: 'A' | 'B' | 'C' | 'D') => {
    if (language === 'hi' && question.optionsHi && question.optionsHi[key]) {
      return question.optionsHi[key];
    }
    return question.options[key];
  };

  return (
    <div id="kbc-main-question-card" className="w-full max-w-4xl mx-auto flex flex-col space-y-3 sm:space-y-4">
      {/* MAHA SAWAL High-Stakes Banner */}
      {isMahaSawal && (
        <div
          id="maha-sawal-banner"
          className="w-full py-1.5 px-4 rounded-xl bg-gradient-to-r from-rose-950 via-amber-900 to-rose-950 border-2 border-rose-500/70 shadow-lg shadow-rose-900/40 flex items-center justify-between text-rose-200 text-xs sm:text-sm animate-pulse"
        >
          <div className="flex items-center space-x-2 font-rajdhani font-extrabold tracking-wider uppercase">
            <Flame className="w-4 h-4 text-rose-400" />
            <span className="text-amber-300">★ {language === 'hi' ? 'महा सवाल (MAHA SAWAL)' : 'MAHA SAWAL'} ★</span>
            <span className="hidden sm:inline text-slate-300">• {language === 'hi' ? 'दूसरा पड़ाव सुरक्षा मील का पत्थर' : '2nd Padav Safety Milestone'}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs font-bold text-amber-400 font-rajdhani">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'हॉटसीट अग्निपरीक्षा' : 'High Stakes Hotseat'}</span>
          </div>
        </div>
      )}

      {/* Question Header & Category */}
      <div className="flex items-center justify-between px-2 text-xs sm:text-sm text-slate-300">
        <div className="flex items-center space-x-2">
          <span
            className={`px-3 py-1 rounded-full font-bold font-rajdhani border text-xs sm:text-sm shadow-sm ${
              isMahaSawal
                ? 'bg-rose-950/80 text-rose-300 border-rose-500/60'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/50'
            }`}
          >
            {language === 'hi' ? `प्रश्न ${question.level} (कुल 16)` : `Question ${question.level} of 16`}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#071339] border border-blue-900/60 text-blue-200 font-medium text-xs">
            {currentCategory}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5">
            <span className="text-slate-400 font-medium hidden sm:inline">
              {language === 'hi' ? 'धनराशि:' : 'Prize:'}
            </span>
            <span className="text-amber-300 font-rajdhani font-extrabold text-base sm:text-lg kbc-gold-glow tracking-wider">
              {currentPrize}
            </span>
            <span className="text-[11px] text-amber-400/80 font-rajdhani font-semibold hidden sm:inline">
              ({pointsVal.toLocaleString('en-IN')} PTS)
            </span>
          </div>
        </div>
      </div>

      {/* Main Question Display Box - Official KBC Hexagon Bar */}
      <div
        id="kbc-question-text-box"
        className={`relative px-6 py-6 sm:px-10 sm:py-7 rounded-2xl bg-gradient-to-r from-[#030922] via-[#08184a] to-[#030922] border-2 shadow-2xl text-center backdrop-blur-xl transition-all ${
          isMahaSawal
            ? 'border-rose-500/70 shadow-rose-950/40'
            : 'border-amber-400/60 shadow-[#030a24]/80'
        }`}
      >
        {/* Diamond Side Highlights */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-6 bg-amber-400/80 rounded-r" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-6 bg-amber-400/80 rounded-l" />

        <div
          className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-[#02071a] border text-[10px] sm:text-xs font-rajdhani uppercase tracking-widest font-extrabold shadow ${
            isMahaSawal ? 'border-rose-500 text-rose-400' : 'border-amber-400 text-amber-300'
          }`}
        >
          {isMahaSawal
            ? language === 'hi' ? 'महा सवाल' : 'MAHA SAWAL'
            : language === 'hi' ? 'कौन बनेगा करोड़पति' : 'Kaun Banega Crorepati'}
        </div>

        <p className={`text-base sm:text-lg md:text-xl font-semibold text-slate-100 leading-relaxed mt-1 ${
          language === 'hi' ? 'font-devanagari' : 'font-sans'
        }`}>
          {currentQuestionText}
        </p>
      </div>

      {/* 4 Options Grid (2x2 on tablet/desktop, stacked on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {optionsKeys.map((key) => {
          const isEliminated = eliminatedOptions.includes(key);
          const isSelected = selectedOption === key;
          const isP2Selected = playerTwoSelection === key;
          const isCorrect = isRevealed && question.correctAnswer === key;
          const isWrongSelected = isRevealed && isSelected && question.correctAnswer !== key;
          const pollPercentage = audiencePoll ? audiencePoll[key] : null;

          if (isEliminated) {
            return (
              <div
                key={key}
                id={`option-${key}-eliminated`}
                className="h-14 sm:h-16 rounded-xl border border-slate-800/40 bg-[#02071a]/50 flex items-center justify-center text-slate-700 opacity-20 pointer-events-none select-none"
              >
                <span className="line-through font-rajdhani">{key}: [Option Eliminated]</span>
              </div>
            );
          }

          // Official KBC Color Styling for options
          let containerStyle = 'bg-gradient-to-r from-[#051138] via-[#0a1e58] to-[#051138] border-amber-500/40 text-slate-200 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/20';
          let indicatorStyle = 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-black border-amber-300';

          if (isCorrect) {
            containerStyle = 'bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-600 border-emerald-300 text-white shadow-xl shadow-emerald-500/60 animate-pulse';
            indicatorStyle = 'bg-white text-emerald-900 border-white';
          } else if (isWrongSelected) {
            containerStyle = 'bg-gradient-to-r from-rose-600 via-rose-700 to-rose-600 border-rose-300 text-white shadow-xl shadow-rose-500/60';
            indicatorStyle = 'bg-white text-rose-900 border-white';
          } else if (isSelected) {
            containerStyle = 'bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 border-amber-200 text-slate-950 font-bold shadow-xl shadow-amber-500/50';
            indicatorStyle = 'bg-slate-950 text-amber-300 border-slate-950';
          }

          return (
            <button
              key={key}
              id={`kbc-option-btn-${key}`}
              type="button"
              disabled={disabled || isLocked}
              onClick={() => onSelectOption(key)}
              className={`relative flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer active:scale-[0.98] ${containerStyle} ${
                disabled || isLocked ? 'cursor-default' : ''
              }`}
            >
              <div className="flex items-center space-x-3 w-full pr-2">
                <span
                  className={`w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 rounded-md flex items-center justify-center font-rajdhani font-black text-sm sm:text-base border shadow-sm transition-colors ${indicatorStyle}`}
                >
                  {key}
                </span>

                <span className={`text-sm sm:text-base font-semibold flex-grow break-words ${
                  language === 'hi' ? 'font-devanagari' : ''
                }`}>
                  {getOptionText(key)}
                </span>
              </div>

              {/* Status Indicator & Poll Percentages */}
              <div className="flex items-center space-x-2 flex-shrink-0">
                {pollPercentage !== null && (
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-rajdhani font-bold ${
                      isSelected || isCorrect ? 'bg-black/40 text-white' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {pollPercentage}%
                  </span>
                )}

                {isCorrect && <Check className="w-5 h-5 text-white animate-bounce" />}
                {isWrongSelected && <X className="w-5 h-5 text-white" />}
                {isSelected && !isRevealed && isLocked && (
                  <Lock className="w-4 h-4 text-slate-950 animate-pulse" />
                )}

                {isP2Selected && !isSelected && (
                  <span
                    title="Player 2 choice"
                    className="px-1.5 py-0.5 rounded text-[10px] bg-cyan-400 text-slate-950 font-bold"
                  >
                    P2
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Sahi Jawab / Galat Jawab Visual Reveal Banner */}
      {isRevealed && (
        <div
          id="kbc-reveal-result-banner"
          className={`w-full py-3 px-4 rounded-xl border-2 flex items-center justify-between font-rajdhani transition-all animate-fadeIn ${
            selectedOption === question.correctAnswer
              ? 'bg-gradient-to-r from-emerald-950 via-[#032e18] to-emerald-950 border-emerald-400 text-emerald-100 shadow-xl shadow-emerald-950/60'
              : 'bg-gradient-to-r from-rose-950 via-[#3a0611] to-rose-950 border-rose-400 text-rose-100 shadow-xl shadow-rose-950/60'
          }`}
        >
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="text-2xl sm:text-3xl">
              {selectedOption === question.correctAnswer ? '🎉' : '⚠️'}
            </span>
            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-wider uppercase">
                {selectedOption === question.correctAnswer
                  ? language === 'hi' ? 'अद्भुत! सही जवाब!' : 'SAHI JAWAB! (CORRECT ANSWER!)'
                  : language === 'hi' ? 'ओह अफ़सोस! गलत जवाब!' : 'GALAT JAWAB! (WRONG ANSWER!)'}
              </div>
              <div className="text-xs opacity-95">
                {selectedOption === question.correctAnswer
                  ? language === 'hi'
                    ? `बधाई हो! आपने ${currentPrize} जीत लिए हैं!`
                    : `Congratulations! You unlocked ${currentPrize}!`
                  : language === 'hi'
                    ? `सही विकल्प था: [${question.correctAnswer}] ${getOptionText(question.correctAnswer)}`
                    : `The correct option was: [${question.correctAnswer}] ${getOptionText(question.correctAnswer)}`}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 text-xs sm:text-sm font-bold flex-shrink-0">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-amber-300 font-mono">
              {currentPrize}
            </span>
          </div>
        </div>
      )}

      {/* Explanation Banner on Reveal */}
      {isRevealed && currentExplanation && (
        <div
          id="kbc-question-explanation"
          className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#061131] to-[#040c24] border border-amber-500/40 text-xs sm:text-sm text-slate-200 backdrop-blur-md"
        >
          <span className="font-bold text-amber-300 mr-2">
            {language === 'hi' ? 'स्पष्टीकरण (ज्ञान कोष):' : 'Explanation:'}
          </span>
          <span className={language === 'hi' ? 'font-devanagari' : ''}>{currentExplanation}</span>
        </div>
      )}
    </div>
  );
};
