import React, { useState } from 'react';
import { GameMode, PlayerState, RoomState, Language } from '../types';
import { Users, Play, Copy, Check, Sparkles, User, Tv, Smartphone, Music, Volume2, History, Trophy, Globe } from 'lucide-react';
import { AmitabhDoodle } from './AmitabhDoodle';
import { StudioAudience } from './StudioAudience';

interface LiveMultiplayerLobbyProps {
  mode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  playerName: string;
  setPlayerName: (name: string) => void;
  playerAvatar: string;
  setPlayerAvatar: (avatar: string) => void;
  // Online WebSocket props
  roomState: RoomState | null;
  currentUserId: string;
  onCreateRoom: () => void;
  onJoinRoom: (code: string) => void;
  onToggleReady: () => void;
  onStartSoloGame: () => void;
  onStartPassAndPlay: (p1: string, p2: string) => void;
  onOpenLeaderboard: () => void;
  onOpenHistory?: () => void;
  sessionCount?: number;
  onPlayTheme?: () => void;
  isThemePlaying?: boolean;
  onTestVoice?: () => void;
  language?: Language;
  onToggleLanguage?: () => void;
}

const AVATARS = ['👑', '⚡', '🌟', '🎯', '🚀', '💎', '🦁', '🔥'];

export const LiveMultiplayerLobby: React.FC<LiveMultiplayerLobbyProps> = ({
  mode,
  onSelectMode,
  playerName,
  setPlayerName,
  playerAvatar,
  setPlayerAvatar,
  roomState,
  currentUserId,
  onCreateRoom,
  onJoinRoom,
  onToggleReady,
  onStartSoloGame,
  onStartPassAndPlay,
  onOpenLeaderboard,
  onOpenHistory,
  sessionCount = 0,
  onPlayTheme,
  isThemePlaying = false,
  onTestVoice,
  language = 'en',
  onToggleLanguage
}) => {
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [p2PassAndPlayName, setP2PassAndPlayName] = useState('Player 2');
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyCode = () => {
    if (!roomState?.roomId) return;
    navigator.clipboard.writeText(roomState.roomId);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const currentPlayer = roomState?.players.find((p) => p.id === currentUserId);
  const otherPlayer = roomState?.players.find((p) => p.id !== currentUserId);

  return (
    <div
      id="kbc-lobby-container"
      className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-3 sm:py-6 flex flex-col items-center relative"
    >
      {/* Animated Studio Audience Background */}
      <StudioAudience state="idle" />

      {/* Hero Showcase Badge & Sound / Language Controls */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>{language === 'hi' ? 'आधिकारिक केबीसी गेम शो अरीना' : 'OFFICIAL KBC GAME SHOW ARENA'}</span>
        </div>

        {/* Audio & Language Experience Bar */}
        <div className="flex items-center space-x-2">
          {onToggleLanguage && (
            <button
              id="lobby-lang-toggle-btn"
              onClick={onToggleLanguage}
              className="flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-rajdhani font-bold bg-[#071948] text-amber-300 border border-amber-500/40 hover:bg-[#0c2a78] transition-colors"
              title="Change Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'hi' ? 'English' : 'हिन्दी'}</span>
            </button>
          )}

          {onPlayTheme && (
            <button
              id="kbc-theme-play-btn"
              onClick={onPlayTheme}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-rajdhani font-bold border transition-all ${
                isThemePlaying
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/40 animate-pulse'
                  : 'bg-slate-900/90 text-amber-300 border-amber-500/40 hover:bg-slate-800'
              }`}
              title="Play iconic KBC Original Orchestral Theme"
            >
              <Music className={`w-3.5 h-3.5 ${isThemePlaying ? 'animate-spin' : ''}`} />
              <span>{isThemePlaying ? (language === 'hi' ? 'संगीत चालू ♪' : 'Theme Playing ♪') : (language === 'hi' ? 'केबीसी धुन ♪' : 'Play KBC Theme ♪')}</span>
            </button>
          )}

          {onTestVoice && (
            <button
              id="amitabh-voice-test-btn"
              onClick={onTestVoice}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-rajdhani font-bold bg-slate-900/90 text-amber-300 border border-amber-500/40 hover:bg-slate-800 transition-colors"
              title="Hear Amitabh Bachchan Welcome Voice"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'hi' ? 'बच्चन जी की आवाज़' : 'Amitabh Voice'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Host Amitabh Bachchan Interactive Greeting Doodle */}
      <div className="w-full flex justify-center mb-3">
        <AmitabhDoodle
          mood="welcome"
          size="md"
          speechText={
            language === 'hi'
              ? "नमस्कार! मैं अमिताभ बच्चन बोल रहा हूँ... स्वागत है आपका कौन बनेगा करोड़पति में! तैयार हो जाइए, लॉक कीजिए अपना उत्तर और जीतिए 7 करोड़ रुपये!"
              : "Namaskar! Main Amitabh Bachchan bol raha hoon... Swagat hai aapka Kaun Banega Crorepati mein! Taiyyar ho jaiye, lock kijiye apna uttar aur jeetiye 7 Crore rupaye!"
          }
        />
      </div>

      {/* Iconic KBC Crest & Main Heading */}
      <div className="text-center mb-5">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 font-rajdhani tracking-wider uppercase kbc-gold-glow">
          {language === 'hi' ? 'कौन बनेगा करोड़पति' : 'Kaun Banega Crorepati'}
        </h1>
        <p className={`text-xs sm:text-sm text-slate-300 mt-1 max-w-lg mx-auto ${
          language === 'hi' ? 'font-devanagari' : 'font-sans'
        }`}>
          {language === 'hi'
            ? 'ज्ञान ही आपको आपका हक दिलाता है। 16 प्रामाणिक सवाल, महा सवाल, सुपर संदूक और ₹7,00,00,000 की ऐतिहासिक यात्रा!'
            : 'The ultimate intellectual hotseat. 16 authentic questions, Maha Sawal, Super Sandook, and the road to ₹7,00,00,000!'}
        </p>

        {/* Primary Instant Play Hotseat Call-to-Action */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="instant-play-game-btn"
            onClick={onStartSoloGame}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-rajdhani font-extrabold text-base sm:text-lg uppercase tracking-wider shadow-xl shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2.5 animate-pulse"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>{language === 'hi' ? 'हॉटसीट पर खेलें (PLAY NOW)' : 'PLAY GAME NOW (HOTSEAT)'}</span>
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div
        id="mode-selector"
        className="w-full grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 bg-[#05133d] border border-amber-500/30 rounded-2xl mb-5 backdrop-blur-md shadow-xl"
      >
        <button
          id="mode-solo-btn"
          onClick={() => onSelectMode('solo')}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold font-rajdhani transition-all ${
            mode === 'solo'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <User className="w-4 h-4" />
          <span>{language === 'hi' ? 'सोलो हॉटसीट' : 'Solo Hotseat'}</span>
        </button>

        <button
          id="mode-pass-play-btn"
          onClick={() => onSelectMode('pass_and_play')}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold font-rajdhani transition-all ${
            mode === 'pass_and_play'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>{language === 'hi' ? '2-खिलाड़ी (पास & प्ले)' : '2P Pass & Play'}</span>
        </button>

        <button
          id="mode-live-online-btn"
          onClick={() => onSelectMode('live_online')}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold font-rajdhani transition-all ${
            mode === 'live_online'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Tv className="w-4 h-4" />
          <span>{language === 'hi' ? 'लाइव ऑनलाइन रूम' : 'Live Online Room'}</span>
        </button>
      </div>

      {/* Mode Specific Config Box */}
      <div className="w-full bg-gradient-to-b from-[#05133d] to-[#02071a] border-2 border-amber-500/40 rounded-3xl p-4 sm:p-7 backdrop-blur-xl shadow-2xl">
        {/* Contestant Name & Avatar Selection */}
        <div className="mb-5">
          <label className="block text-xs uppercase font-rajdhani font-bold text-amber-300 mb-1.5">
            {language === 'hi' ? 'प्रतियोगी का नाम' : 'Contestant Name'}
          </label>
          <input
            id="contestant-name-input"
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder={language === 'hi' ? 'अपना नाम दर्ज करें...' : 'Enter your name...'}
            className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
          />

          <div className="mt-2.5 flex items-center space-x-2 overflow-x-auto pb-1">
            <span className="text-xs text-slate-400 mr-1 flex-shrink-0">
              {language === 'hi' ? 'अवतार:' : 'Avatar:'}
            </span>
            {AVATARS.map((av) => (
              <button
                key={av}
                id={`avatar-select-${av}`}
                type="button"
                onClick={() => setPlayerAvatar(av)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base sm:text-lg transition-all ${
                  playerAvatar === av
                    ? 'bg-amber-500 border-2 border-amber-300 scale-110 shadow-md'
                    : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
        </div>

        {/* 1. Solo Hotseat Mode */}
        {mode === 'solo' && (
          <div className="space-y-4">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/70 border border-amber-500/20 text-xs text-slate-300 space-y-1.5">
              <p className="font-bold text-amber-300 text-sm">
                {language === 'hi' ? 'आधिकारिक केबीसी नियम:' : 'Official KBC Rules:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>
                    {language === 'hi'
                      ? 'क्रमबद्ध 16 सवाल ₹7 करोड़ तक'
                      : '16 Progressive Questions up to ₹7 Crore'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>
                    {language === 'hi'
                      ? '2 सुरक्षित पड़ाव: Q5 (₹25,000) एवं Q10 (₹5,00,000)'
                      : '2 Guaranteed Milestones: Q5 (₹25k) & Q10 (₹5L)'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>
                    {language === 'hi'
                      ? 'महा सवाल (Q5 के बाद) नई लाइफलाइन के लिए'
                      : 'Maha Sawal at Level 5 for Bonus Lifeline'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>
                    {language === 'hi'
                      ? 'सुपर संदूक रैपिड-फायर (पड़ाव 2 पार करने पर)'
                      : 'Super Sandook Rapid-Fire Quiz after Padav 2'}
                  </span>
                </div>
              </div>
            </div>

            <button
              id="start-solo-game-btn"
              onClick={onStartSoloGame}
              className="w-full py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold font-rajdhani text-base uppercase tracking-wider shadow-lg shadow-amber-500/30 active:scale-98 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>{language === 'hi' ? 'सोलो हॉटसीट प्रारंभ करें' : 'Start Solo Hotseat'}</span>
            </button>
          </div>
        )}

        {/* 2. Same Screen 2-Player (Pass & Play) */}
        {mode === 'pass_and_play' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <label className="block text-xs uppercase font-rajdhani font-bold text-amber-300 mb-1.5">
                {language === 'hi' ? 'खिलाड़ी 2 का नाम' : 'Player 2 Name'}
              </label>
              <input
                id="player2-name-input"
                type="text"
                value={p2PassAndPlayName}
                onChange={(e) => setP2PassAndPlayName(e.target.value)}
                placeholder={language === 'hi' ? 'खिलाड़ी 2 का नाम दर्ज करें...' : 'Enter Player 2 name...'}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
              <p className="text-xs text-slate-400 mt-2">
                {language === 'hi'
                  ? 'दोनों खिलाड़ी इसी स्क्रीन पर बारी-बारी से सवालों के जवाब देंगे। देखें कौन बनता है करोड़पति!'
                  : 'Both players take turns answering questions on this screen. Compete for highest winnings!'}
              </p>
            </div>

            <button
              id="start-pass-play-btn"
              onClick={() => onStartPassAndPlay(playerName, p2PassAndPlayName)}
              className="w-full py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold font-rajdhani text-base uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-98 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{language === 'hi' ? '2-प्लेयर मुकाबला शुरू करें' : 'Launch 2-Player Showdown'}</span>
            </button>
          </div>
        )}

        {/* 3. Live Online 2-Player (WebSocket) */}
        {mode === 'live_online' && (
          <div className="space-y-5">
            {!roomState ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Create Room */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/60 border border-amber-500/30 flex flex-col justify-between">
                  <div>
                    <h3 className="font-rajdhani text-base font-bold text-amber-300 mb-1">
                      {language === 'hi' ? 'लाइव मैच होस्ट करें' : 'Host a Live Match'}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">
                      {language === 'hi'
                        ? 'रूम कोड बनाएं और अपने मित्र को अमिताभ बच्चन जी के साथ लाइव खेलने के लिए आमंत्रित करें।'
                        : 'Create a room code and invite your friend to play live with Amitabh Bachchan.'}
                    </p>
                  </div>
                  <button
                    id="create-room-btn"
                    onClick={onCreateRoom}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold font-rajdhani text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
                  >
                    {language === 'hi' ? 'लाइव रूम बनाएं' : 'Create Live Room'}
                  </button>
                </div>

                {/* Join Room */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/60 border border-amber-500/30 flex flex-col justify-between">
                  <div>
                    <h3 className="font-rajdhani text-base font-bold text-amber-300 mb-1">
                      {language === 'hi' ? 'लाइव मैच में जुड़ें' : 'Join Live Match'}
                    </h3>
                    <p className="text-xs text-slate-400 mb-3">
                      {language === 'hi'
                        ? 'अपने मित्र द्वारा साझा किया गया 6-अक्षरों का रूम कोड दर्ज करें।'
                        : 'Enter the 6-character room code shared by your friend.'}
                    </p>
                    <input
                      id="join-code-input"
                      type="text"
                      maxLength={6}
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                      placeholder="e.g. KBC456"
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-amber-400 text-center font-rajdhani font-bold text-lg tracking-widest uppercase focus:outline-none focus:border-amber-400 mb-3"
                    />
                  </div>
                  <button
                    id="join-room-btn"
                    disabled={joinCodeInput.trim().length < 3}
                    onClick={() => onJoinRoom(joinCodeInput.trim())}
                    className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-amber-300 border border-amber-500/30 font-bold font-rajdhani text-sm uppercase tracking-wider active:scale-95 transition-all"
                  >
                    {language === 'hi' ? 'लाइव शो में प्रवेश करें' : 'Enter Live Show'}
                  </button>
                </div>
              </div>
            ) : (
              /* Active Room Lobby with 2 Players */
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl bg-slate-950 border border-amber-500/40 gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block">
                      {language === 'hi' ? 'रूम कोड' : 'ROOM CODE'}
                    </span>
                    <span className="font-rajdhani font-extrabold text-2xl text-amber-400 tracking-widest">
                      {roomState.roomId}
                    </span>
                  </div>

                  <button
                    id="copy-room-code-btn"
                    onClick={handleCopyCode}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? (language === 'hi' ? 'कोड कॉपी हो गया!' : 'Code Copied!') : (language === 'hi' ? 'रूम कोड कॉपी करें' : 'Copy Room Code')}</span>
                  </button>
                </div>

                {/* Contestants Status Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Player 1 */}
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30">
                    <div className="flex items-center space-x-3">
                      <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl">
                        {currentPlayer?.avatar || playerAvatar}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-100 block">
                          {currentPlayer?.name || playerName} ({language === 'hi' ? 'आप' : 'You'})
                        </span>
                        <span
                          className={`text-xs font-semibold font-rajdhani ${
                            currentPlayer?.isReady ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        >
                          {currentPlayer?.isReady
                            ? (language === 'hi' ? '✓ हॉटसीट के लिए तैयार' : '✓ Ready for Hot Seat')
                            : (language === 'hi' ? 'तैयार होने की प्रतीक्षा...' : 'Waiting to ready up...')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Player 2 */}
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                    {otherPlayer ? (
                      <div className="flex items-center space-x-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl">
                          {otherPlayer.avatar}
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-100 block">
                            {otherPlayer.name}
                          </span>
                          <span
                            className={`text-xs font-semibold font-rajdhani ${
                              otherPlayer.isReady ? 'text-emerald-400' : 'text-slate-400'
                            }`}
                          >
                            {otherPlayer.isReady
                              ? (language === 'hi' ? '✓ हॉटसीट के लिए तैयार' : '✓ Ready for Hot Seat')
                              : (language === 'hi' ? 'तैयार होने की प्रतीक्षा...' : 'Waiting to ready up...')}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-xs text-slate-500 py-3">
                        <span>
                          {language === 'hi'
                            ? 'खिलाड़ी 2 द्वारा कोड दर्ज करने की प्रतीक्षा...'
                            : 'Waiting for Player 2 to enter code...'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Ready Up Button */}
                <button
                  id="toggle-ready-btn"
                  onClick={onToggleReady}
                  className={`w-full py-3.5 rounded-2xl font-rajdhani font-bold text-base uppercase tracking-wider shadow-lg active:scale-95 transition-all ${
                    currentPlayer?.isReady
                      ? 'bg-slate-800 text-amber-300 border border-amber-500/40'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/30'
                  }`}
                >
                  {currentPlayer?.isReady
                    ? (language === 'hi' ? 'तैयार हैं! (रद्द करने के लिए क्लिक करें)' : 'Ready! (Click to Unready)')
                    : (language === 'hi' ? 'लाइव शो शुरू करने के लिए तैयार (Ready) दबाएं!' : 'Press Ready to Start Live Show!')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Global Quick Action Navigation Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onOpenHistory && (
          <button
            id="open-history-home-btn"
            onClick={onOpenHistory}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:border-amber-400 hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-all shadow-md"
          >
            <History className="w-4 h-4 text-amber-400" />
            <span>{language === 'hi' ? `सत्र इतिहास (${sessionCount})` : `Session History (${sessionCount})`}</span>
          </button>
        )}

        <button
          id="open-leaderboard-home-btn"
          onClick={onOpenLeaderboard}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:border-amber-400 hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-all shadow-md"
        >
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>{language === 'hi' ? 'हॉल ऑफ फेम & लीडरबोर्ड' : 'Hall of Fame & Leaderboard'}</span>
        </button>
      </div>
    </div>
  );
};
