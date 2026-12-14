import React from 'react';
import { Sparkles, Mic, Volume2 } from 'lucide-react';

export type AmitabhMood = 'welcome' | 'speaking' | 'thinking' | 'locking' | 'celebrating' | 'serious';

interface AmitabhDoodleProps {
  mood?: AmitabhMood;
  speechText?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSpeechBubble?: boolean;
  onDoodleClick?: () => void;
  className?: string;
}

export const AmitabhDoodle: React.FC<AmitabhDoodleProps> = ({
  mood = 'welcome',
  speechText,
  size = 'md',
  showSpeechBubble = true,
  onDoodleClick,
  className = ''
}) => {
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
    xl: 'w-48 h-48 sm:w-56 sm:h-56'
  };

  const isSpeaking = mood === 'speaking' || !!speechText;

  return (
    <div className={`relative flex items-center gap-3 ${className}`}>
      {/* Interactive Doodle Graphic */}
      <div
        id="amitabh-bachchan-doodle"
        onClick={onDoodleClick}
        title="Amitabh Bachchan - Host of KBC"
        className={`relative ${sizeMap[size]} flex-shrink-0 cursor-pointer group transition-transform duration-300 hover:scale-105 select-none`}
      >
        {/* Glow halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/20 via-yellow-400/10 to-blue-500/20 blur-md group-hover:blur-lg transition-all duration-300 animate-pulse" />

        {/* Vector SVG Doodle */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-xl relative z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#090d16" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7c8a0" />
              <stop offset="100%" stopColor="#e2ad82" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="goldAcc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>

          {/* Background Stage Disc */}
          <circle cx="100" cy="100" r="92" fill="#0b1329" stroke="#f59e0b" strokeWidth="3" strokeDasharray={mood === 'locking' ? "4 4" : "none"} opacity="0.95" />
          <circle cx="100" cy="100" r="86" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />

          {/* Shoulders & Bandhgala Suit */}
          <path
            d="M 35 192 C 38 145, 62 135, 100 135 C 138 135, 162 145, 165 192 Z"
            fill="url(#suitGrad)"
            stroke="#475569"
            strokeWidth="2"
          />

          {/* Bandhgala Mandarin Collar */}
          <path
            d="M 80 135 L 100 148 L 120 135 L 122 125 C 110 123, 90 123, 78 125 Z"
            fill="#090d16"
            stroke="url(#goldAcc)"
            strokeWidth="1.5"
          />

          {/* Golden Lapel Pin / KBC Brooch */}
          <circle cx="74" cy="155" r="4.5" fill="url(#goldAcc)" stroke="#d97706" strokeWidth="1" />
          <polygon points="74,151 76,155 74,159 72,155" fill="#fef08a" />

          {/* Suit Buttons */}
          <circle cx="100" cy="160" r="2.5" fill="#f59e0b" />
          <circle cx="100" cy="175" r="2.5" fill="#f59e0b" />

          {/* Pocket Square (Crimson & Gold) */}
          <polygon points="126,162 136,152 142,164" fill="#dc2626" />
          <polygon points="132,160 138,154 144,162" fill="#f59e0b" />

          {/* Neck */}
          <path d="M 86 110 L 86 130 C 94 135, 106 135, 114 130 L 114 110 Z" fill="url(#skinGrad)" />

          {/* Ears */}
          <ellipse cx="60" cy="85" rx="7" ry="12" fill="#e2ad82" stroke="#b45309" strokeWidth="0.8" />
          <ellipse cx="140" cy="85" rx="7" ry="12" fill="#e2ad82" stroke="#b45309" strokeWidth="0.8" />

          {/* Head / Face Contour (Tall, dignified jawline) */}
          <path
            d="M 64 70 C 64 35, 136 35, 136 70 C 136 102, 126 122, 100 122 C 74 122, 64 102, 64 70 Z"
            fill="url(#skinGrad)"
            stroke="#b45309"
            strokeWidth="1.2"
          />

          {/* Iconic Hair (Silver streaks at temples) */}
          <path
            d="M 62 65 C 60 40, 75 22, 100 22 C 125 22, 140 40, 138 65 C 132 45, 120 38, 100 38 C 78 38, 68 45, 62 65 Z"
            fill="url(#hairGrad)"
          />
          {/* Salt & Pepper Side hair waves */}
          <path d="M 61 65 C 59 72, 62 82, 66 84 C 64 78, 63 70, 65 65 Z" fill="#94a3b8" />
          <path d="M 139 65 C 141 72, 138 82, 134 84 C 136 78, 137 70, 135 65 Z" fill="#94a3b8" />

          {/* Character Eyebrows (Prominent, dignified) */}
          <path
            d={mood === 'locking' ? "M 74 65 Q 84 68 93 64" : "M 73 66 Q 84 62 93 65"}
            stroke="#1e293b"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={mood === 'locking' ? "M 107 64 Q 116 68 126 65" : "M 107 65 Q 116 62 127 66"}
            stroke="#1e293b"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes */}
          <ellipse cx="83" cy="74" rx="5" ry="3.5" fill="#ffffff" />
          <circle cx={mood === 'locking' ? "84" : "83"} cy="74" r="2.5" fill="#1e293b" />
          <circle cx="84" cy="73" r="0.8" fill="#ffffff" />

          <ellipse cx="117" cy="74" rx="5" ry="3.5" fill="#ffffff" />
          <circle cx={mood === 'locking' ? "116" : "117"} cy="74" r="2.5" fill="#1e293b" />
          <circle cx="118" cy="73" r="0.8" fill="#ffffff" />

          {/* Iconic Amitabh Glasses (Thick black/metallic stylish frame) */}
          {/* Left Frame */}
          <rect x="71" y="66" width="24" height="17" rx="4" fill="none" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="73" y="68" width="20" height="13" rx="2" fill="#38bdf8" fillOpacity="0.12" />
          {/* Right Frame */}
          <rect x="105" y="66" width="24" height="17" rx="4" fill="none" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="107" y="68" width="20" height="13" rx="2" fill="#38bdf8" fillOpacity="0.12" />
          {/* Bridge */}
          <line x1="95" y1="73" x2="105" y2="73" stroke="#0f172a" strokeWidth="2.5" />
          {/* Temples */}
          <line x1="71" y1="72" x2="61" y2="70" stroke="#0f172a" strokeWidth="2" />
          <line x1="129" y1="72" x2="139" y2="70" stroke="#0f172a" strokeWidth="2" />

          {/* Nose (Prominent & sharp) */}
          <path d="M 98 75 L 98 90 L 103 91" fill="none" stroke="#c27845" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Signature French Beard / Goatee (Salt and Pepper) */}
          {/* Mustache */}
          <path
            d="M 87 97 Q 100 95 113 97 Q 100 101 87 97 Z"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="0.8"
          />
          {/* Goatee Beard around chin */}
          <path
            d="M 91 103 C 89 114, 94 122, 100 122 C 106 122, 111 114, 109 103 C 105 106, 95 106, 91 103 Z"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="1"
          />
          {/* Soul patch / white strands */}
          <path d="M 98 102 L 102 102 L 100 108 Z" fill="#cbd5e1" />
          <line x1="95" y1="115" x2="105" y2="115" stroke="#f1f5f9" strokeWidth="0.8" />

          {/* Mouth / Smile or Speech movement */}
          {isSpeaking ? (
            <ellipse cx="100" cy="100" rx="4.5" ry="3" fill="#7f1d1d" stroke="#1e293b" strokeWidth="0.8" />
          ) : mood === 'celebrating' ? (
            <path d="M 93 99 Q 100 106 107 99" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
          ) : mood === 'locking' ? (
            <line x1="94" y1="99" x2="106" y2="99" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M 94 99 Q 100 103 106 99" fill="none" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          )}

          {/* Pose Overlays: Hand Gestures */}
          {mood === 'welcome' && (
            /* Namaste hands or classic warm host hand */
            <g transform="translate(82, 155)">
              <ellipse cx="12" cy="10" rx="9" ry="12" fill="#e2ad82" stroke="#b45309" strokeWidth="1" />
              <ellipse cx="24" cy="10" rx="9" ry="12" fill="#e2ad82" stroke="#b45309" strokeWidth="1" />
              <line x1="18" y1="0" x2="18" y2="20" stroke="#b45309" strokeWidth="1" />
            </g>
          )}

          {mood === 'locking' && (
            /* Pointing hand towards computer ji */
            <g transform="translate(130, 138)">
              <rect x="0" y="10" width="30" height="14" rx="6" fill="#1e293b" />
              <path d="M 28 17 L 46 17" stroke="#e2ad82" strokeWidth="6" strokeLinecap="round" />
              <circle cx="46" cy="17" r="3" fill="#f59e0b" className="animate-ping" />
            </g>
          )}

          {mood === 'celebrating' && (
            /* Thumbs up / celebratory sparkles */
            <g>
              <polygon points="35,45 38,35 45,38 40,48" fill="#fbbf24" className="animate-bounce" />
              <polygon points="160,45 163,35 170,38 165,48" fill="#fbbf24" className="animate-bounce" />
            </g>
          )}

          {/* Microphone in hand when speaking */}
          {isSpeaking && (
            <g transform="translate(132, 130)">
              <rect x="5" y="10" width="8" height="24" rx="3" fill="#334155" />
              <circle cx="9" cy="8" r="7" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
              <path d="M 5 8 Q 9 4 13 8" stroke="#ffffff" strokeWidth="1" fill="none" />
            </g>
          )}
        </svg>

        {/* Live Audio indicator badge */}
        {isSpeaking && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 z-20">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-gradient-to-r from-amber-500 to-yellow-400 items-center justify-center text-slate-950 shadow-md">
              <Volume2 className="w-3 h-3 text-slate-950 font-bold" />
            </span>
          </span>
        )}
      </div>

      {/* Comic Speech Bubble */}
      {showSpeechBubble && speechText && (
        <div
          id="amitabh-speech-bubble"
          className="relative max-w-xs sm:max-w-md bg-gradient-to-br from-slate-900/95 via-slate-900 to-indigo-950/90 border-2 border-amber-500/60 rounded-2xl px-4 py-2.5 shadow-2xl backdrop-blur-md animate-fadeIn"
        >
          {/* Bubble Pointer Triangle */}
          <div className="absolute top-5 -left-2.5 w-0 h-0 border-t-[8px] border-t-transparent border-r-[10px] border-r-amber-500/60 border-b-[8px] border-b-transparent" />
          <div className="absolute top-5 -left-1.5 w-0 h-0 border-t-[7px] border-t-transparent border-r-[9px] border-r-slate-900 border-b-[7px] border-b-transparent" />

          <div className="flex items-center space-x-1.5 mb-1">
            <span className="font-cinzel text-xs font-bold text-amber-300 tracking-wider flex items-center">
              <Sparkles className="w-3 h-3 text-yellow-400 mr-1" />
              AMITABH BACHCHAN
            </span>
            <span className="text-[10px] text-slate-400 font-sans">• Host</span>
          </div>

          <p className="font-serif italic text-xs sm:text-sm text-slate-100 leading-snug">
            "{speechText}"
          </p>
        </div>
      )}
    </div>
  );
};
