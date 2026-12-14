import React, { useState, useEffect, useRef } from 'react';
import { BuzzerQuestion, PlayerState, Language } from '../types';
import { AmitabhDoodle } from './AmitabhDoodle';
import { StudioAudience } from './StudioAudience';
import { amitabhHost } from '../utils/amitabhVoice';
import { sounds } from '../utils/audio';
import { Clock, Zap, Trophy, RotateCcw, ArrowRight, Home } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FastestFingerBuzzerProps {
  question: BuzzerQuestion;
  players: PlayerState[];
  currentUserId: string;
  isMultiplayer: boolean;
  onSelectHotseatWinner: (winnerId: string) => void;
  language?: Language;
  onGoHome?: () => void;
}

export const FastestFingerBuzzer: React.FC<FastestFingerBuzzerProps> = ({
  question,
  players,
  currentUserId,
  isMultiplayer,
  onSelectHotseatWinner,
  language = 'en',
  onGoHome
}) => {
  const [selectedSequence, setSelectedSequence] = useState<('A' | 'B' | 'C' | 'D')[]>([]);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimeSeconds, setLockTimeSeconds] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [winner, setWinner] = useState<{ id: string; name: string; time: number } | null>(null);
  const [speech, setSpeech] = useState<string>(
    language === 'hi'
      ? "देवियों और सज्जनों, आइए शुरू करते हैं फास्टेस्ट फिंगर फर्स्ट! जो सही क्रम सबसे पहले लगाएगा, वही आएगा हॉटसीट पर!"
      : "Deviyo aur sajjano, aaiye shuru karte hain Fastest Finger First! Jo sahi kram sabse pehle lagayega, wahi aayega Hotseat par!"
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimestampRef = useRef<number>(Date.now());

  const currentQText = language === 'hi' && question.questionHi ? question.questionHi : question.question;
  const currentCategory = language === 'hi' && question.categoryHi ? question.categoryHi : question.category;
  const currentExplanation = language === 'hi' && question.explanationHi ? question.explanationHi : question.explanation;

  useEffect(() => {
    amitabhHost.speak(
      language === 'hi'
        ? "फास्टेस्ट फिंगर फर्स्ट! सवाल आपकी स्क्रीन पर!"
        : "Deviyo aur sajjano, Fastest Finger First! Sawal aapke computer screen par!",
      "Fastest Finger First round begins! Question on your screen!"
    );
    sounds.playStart();

    // Start millisecond timer
    startTimestampRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedMs(Date.now() - startTimestampRef.current);
    }, 40);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [language]);

  const handleSelectItem = (id: 'A' | 'B' | 'C' | 'D') => {
    if (isLocked) return;
    sounds.playClick();

    if (selectedSequence.includes(id)) {
      // Remove if already tapped
      setSelectedSequence((prev) => prev.filter((item) => item !== id));
    } else if (selectedSequence.length < 4) {
      setSelectedSequence((prev) => [...prev, id]);
    }
  };

  const handleReset = () => {
    if (isLocked) return;
    sounds.playClick();
    setSelectedSequence([]);
  };

  const handleLockBuzzer = () => {
    if (selectedSequence.length !== 4 || isLocked) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const finishTime = (Date.now() - startTimestampRef.current) / 1000;
    setLockTimeSeconds(finishTime);
    setIsLocked(true);
    sounds.playLock();

    amitabhHost.lockAnswer(selectedSequence.join(' - '));

    // After brief suspense, reveal results
    setTimeout(() => {
      setIsRevealed(true);
      evaluateWinner(finishTime);
    }, 2200);
  };

  const evaluateWinner = (userTime: number) => {
    const isUserCorrect =
      selectedSequence.length === 4 &&
      selectedSequence.every((val, idx) => val === question.correctSequence[idx]);

    const myPlayer = players.find((p) => p.id === currentUserId) || players[0];

    let winningPlayer: { id: string; name: string; time: number };

    if (isMultiplayer && players.length >= 2) {
      const opponent = players.find((p) => p.id !== currentUserId);
      const opponentTime = Number((userTime + (Math.random() * 2 - 0.8)).toFixed(2));
      const opponentCorrect = Math.random() > 0.4;

      if (isUserCorrect && (!opponentCorrect || userTime <= opponentTime)) {
        winningPlayer = { id: myPlayer.id, name: myPlayer.name, time: Number(userTime.toFixed(2)) };
      } else if (opponentCorrect && !isUserCorrect) {
        winningPlayer = { id: opponent?.id || 'p2', name: opponent?.name || 'Player 2', time: Math.max(2.5, opponentTime) };
      } else {
        winningPlayer = { id: myPlayer.id, name: myPlayer.name, time: Number(userTime.toFixed(2)) };
      }
    } else {
      winningPlayer = { id: myPlayer.id, name: myPlayer.name, time: Number(userTime.toFixed(2)) };
    }

    setWinner(winningPlayer);

    if (isUserCorrect) {
      sounds.playSahiJawab();
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      const dialogue = language === 'hi'
        ? `अद्भुत! फास्टेस्ट फिंगर फर्स्ट के विजेता हैं ${winningPlayer.name}! इन्होंने मात्र ${winningPlayer.time} सेकंड में सही क्रम लगाया! आइए हॉटसीट पर!`
        : `Adbhut! Fastest Finger First ke vijeta hain ${winningPlayer.name}! Inhone matr ${winningPlayer.time} seconds mein bilkul sahi kram lagaya hai! Aaiye Hotseat par!`;
      setSpeech(dialogue);
      amitabhHost.speak(dialogue);
    } else {
      sounds.playWrong();
      const dialogue = language === 'hi'
        ? `आपका प्रयास सराहनीय था ${winningPlayer.name}! सही क्रम यह था: ${question.correctSequence.join(' -> ')}. अब आइए और हॉटसीट पर खेलिए!`
        : `Aapka prayas behad shandar tha ${winningPlayer.name}! Sahi kram yeh tha: ${question.correctSequence.join(' -> ')}. Ab aaiye aur Hotseat par apna gyaan dikhaiye!`;
      setSpeech(dialogue);
      amitabhHost.speak(dialogue);
    }
  };

  const formattedTimer = (elapsedMs / 1000).toFixed(2);

  const getItemText = (item: { id: string; text: string; textHi?: string }) => {
    return language === 'hi' && item.textHi ? item.textHi : item.text;
  };

  return (
    <div
      id="fastest-finger-first-arena"
      className="w-full max-w-4xl mx-auto px-4 py-4 flex flex-col items-center justify-between min-h-[82vh]"
    >
      {/* Studio Audience Ambient Backdrop */}
      <StudioAudience state={isRevealed ? 'cheering' : isLocked ? 'tense' : 'idle'} />

      {/* Arena Stage Header */}
      <div className="w-full flex items-center justify-between py-2 border-b border-amber-500/30 mb-4">
        <div className="flex items-center space-x-3">
          {onGoHome && (
            <button
              id="fff-home-btn"
              onClick={onGoHome}
              className="p-1.5 rounded-lg bg-slate-900 border border-amber-500/40 text-amber-300 hover:bg-slate-800 transition-colors"
              title={language === 'hi' ? 'मुख्य पृष्ठ पर वापस जाएं' : 'Go to Homepage'}
            >
              <Home className="w-4 h-4" />
            </button>
          )}

          <span className="px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 font-rajdhani font-bold text-xs tracking-wider flex items-center">
            <Zap className="w-3.5 h-3.5 text-amber-400 mr-1 animate-pulse" />
            {language === 'hi' ? 'फास्टेस्ट फिंगर फर्स्ट' : 'FASTEST FINGER FIRST'}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            {language === 'hi' ? '(हॉटसीट चयन राउंड)' : '(Buzzer Round)'}
          </span>
        </div>

        {/* Live Millisecond Speed Clock & Quick Entry */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            id="skip-buzzer-to-hotseat-btn"
            onClick={() => {
              const myPlayer = players.find((p) => p.id === currentUserId) || players[0];
              onSelectHotseatWinner(myPlayer.id);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-500/30 text-amber-300 text-xs font-rajdhani font-bold flex items-center space-x-1 transition-colors"
            title="Skip Buzzer Round and start Hotseat directly"
          >
            <span>{language === 'hi' ? 'सीधे हॉटसीट पर जाएं' : 'Skip to Hotseat'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center space-x-2 px-3 py-1 rounded-xl bg-slate-900 border border-amber-500/50 shadow-inner">
            <Clock className="w-4 h-4 text-amber-400 animate-spin" />
            <span className="font-mono font-bold text-sm sm:text-base text-amber-300">
              {isLocked ? `${lockTimeSeconds?.toFixed(2)}s` : `${formattedTimer}s`}
            </span>
          </div>
        </div>
      </div>

      {/* Amitabh Bachchan Interactive Doodle Host */}
      <div className="w-full flex justify-center mb-3">
        <AmitabhDoodle
          mood={isRevealed ? 'celebrating' : isLocked ? 'locking' : 'speaking'}
          speechText={speech}
          size="md"
        />
      </div>

      {/* Main Buzzer Question Card */}
      <div className="w-full bg-gradient-to-b from-[#06123a] via-[#040c28] to-[#02071a] border-2 border-amber-500/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md mb-4">
        <div className="text-center mb-4">
          <span className="text-xs font-semibold text-amber-400/90 uppercase tracking-wider font-rajdhani">
            {language === 'hi' ? 'श्रेणी:' : 'Category:'} {currentCategory}
          </span>
          <h2 className={`text-base sm:text-xl font-bold text-slate-100 mt-1 ${
            language === 'hi' ? 'font-devanagari' : 'font-rajdhani'
          }`}>
            {currentQText}
          </h2>
        </div>

        {/* Selected Sequence Slots (1st, 2nd, 3rd, 4th) */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-5">
          {[0, 1, 2, 3].map((pos) => {
            const selectedId = selectedSequence[pos];
            const itemObj = question.items.find((it) => it.id === selectedId);

            return (
              <div
                key={`slot-${pos}`}
                className={`flex-1 max-w-[170px] min-h-[60px] p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                  itemObj
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/20'
                    : 'bg-slate-950/60 border-slate-700/60 text-slate-500 border-dashed'
                }`}
              >
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  {language === 'hi' ? `${pos + 1} स्थान` : `${pos + 1}${pos === 0 ? 'st' : pos === 1 ? 'nd' : pos === 2 ? 'rd' : 'th'}`}
                </span>
                <span className="font-rajdhani font-bold text-xs sm:text-sm line-clamp-2">
                  {itemObj ? `${itemObj.id}. ${getItemText(itemObj)}` : language === 'hi' ? 'नीचे से चुनें' : 'Select below'}
                </span>
              </div>
            );
          })}
        </div>

        {/* 4 Interactive Order Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-4">
          {question.items.map((item) => {
            const isPicked = selectedSequence.includes(item.id);
            const pickedIndex = selectedSequence.indexOf(item.id);
            const isCorrectPosition =
              isRevealed && question.correctSequence[pickedIndex] === item.id;

            return (
              <button
                key={item.id}
                id={`fff-item-${item.id}`}
                disabled={isLocked}
                onClick={() => handleSelectItem(item.id)}
                className={`relative flex items-center p-3 rounded-2xl border text-left transition-all duration-200 active:scale-95 ${
                  isRevealed
                    ? isCorrectPosition
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200'
                      : 'bg-rose-950/80 border-rose-500 text-rose-200'
                    : isPicked
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg shadow-amber-500/30'
                    : 'bg-[#030922] border-slate-700 hover:border-amber-400/60 text-slate-200 hover:bg-[#06123a]'
                }`}
              >
                {/* Option Badge */}
                <span
                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs mr-3 flex-shrink-0 border ${
                    isPicked
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-slate-400 border-slate-700'
                  }`}
                >
                  {item.id}
                </span>

                <span className={`text-xs sm:text-sm font-medium pr-6 flex-1 ${
                  language === 'hi' ? 'font-devanagari' : ''
                }`}>
                  {getItemText(item)}
                </span>

                {/* Sequence Number Indicator */}
                {isPicked && (
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center">
                    {pickedIndex + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        {!isLocked && (
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              id="fff-reset-btn"
              onClick={handleReset}
              disabled={selectedSequence.length === 0}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1.5 transition-colors disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'रीसेट करें' : 'Reset Order'}</span>
            </button>

            <button
              id="fff-buzzer-lock-btn"
              onClick={handleLockBuzzer}
              disabled={selectedSequence.length !== 4}
              className={`flex-1 max-w-xs px-5 py-2.5 rounded-xl font-rajdhani font-bold text-sm uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-200 ${
                selectedSequence.length === 4
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/40 cursor-pointer animate-pulse'
                  : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
              }`}
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>{language === 'hi' ? 'क्रम लॉक करें (LOCK)' : 'BUZZ & LOCK SEQUENCE'}</span>
            </button>
          </div>
        )}

        {/* Winner Showcase After Reveal */}
        {isRevealed && winner && (
          <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-950/80 via-slate-950 to-amber-950/80 border-2 border-amber-500/60 text-center animate-fadeIn">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-bold font-rajdhani mb-2">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'hi' ? 'हॉटसीट प्रतियोगी चयनित' : 'HOTSEAT CONTESTANT SELECTED'}</span>
            </div>

            <h3 className="font-rajdhani text-lg sm:text-2xl font-extrabold text-amber-300 mb-1">
              🏆 {winner.name} ({language === 'hi' ? `${winner.time} सेकंड में` : `In ${winner.time}s`})
            </h3>

            <p className="text-xs text-slate-300 max-w-lg mx-auto mb-4 font-sans">
              {language === 'hi' ? 'सही क्रम:' : 'Correct Sequence:'}{' '}
              <span className="font-mono font-bold text-amber-400">
                {question.correctSequence.join(' ➔ ')}
              </span>
              <br />
              <span className="text-slate-400">{currentExplanation}</span>
            </p>

            <button
              id="proceed-to-hotseat-btn"
              onClick={() => onSelectHotseatWinner(winner.id)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-rajdhani font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-xl shadow-amber-500/40 transition-transform active:scale-95 inline-flex items-center space-x-2"
            >
              <span>{language === 'hi' ? 'केबीसी हॉटसीट में प्रवेश करें' : 'ENTER THE KBC HOTSEAT'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
