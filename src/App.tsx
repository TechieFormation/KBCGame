import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  GameMode, 
  GamePhase, 
  PlayerState, 
  RoomState, 
  Question, 
  LifelineType, 
  LeaderboardEntry,
  SessionHistoryEntry,
  PRIZE_LADDER,
  getGuaranteedPrize 
} from './types';
import { PRIMARY_QUESTIONS, FLIP_REPLACEMENT_QUESTIONS, generateQuestionLadder } from './data/questions';
import { sounds } from './utils/audio';
import { MoneyLadder } from './components/MoneyLadder';
import { LifelineBar } from './components/LifelineBar';
import { QuestionCard } from './components/QuestionCard';
import { TimerGauge } from './components/TimerGauge';
import { AudiencePollModal } from './components/AudiencePollModal';
import { PhoneFriendModal } from './components/PhoneFriendModal';
import { KbcChequeModal } from './components/KbcChequeModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { SessionHistoryModal } from './components/SessionHistoryModal';
import { LiveMultiplayerLobby } from './components/LiveMultiplayerLobby';
import { SuperSandookModal } from './components/SuperSandookModal';
import { PrizePointsModal } from './components/PrizePointsModal';
import { HostVoiceBar } from './components/HostVoiceBar';
import { amitabhHost } from './utils/amitabhVoice';
import { FastestFingerBuzzer } from './components/FastestFingerBuzzer';
import { MahaSawalModal } from './components/MahaSawalModal';
import { AmitabhDoodle, AmitabhMood } from './components/AmitabhDoodle';
import { StudioAudience } from './components/StudioAudience';
import { BUZZER_QUESTIONS, getRandomBuzzerQuestion } from './data/buzzerQuestions';
import confetti from 'canvas-confetti';
import { 
  Volume2, 
  VolumeX, 
  Trophy, 
  ArrowLeft, 
  DoorOpen, 
  Award, 
  Sparkles, 
  Menu, 
  Smile, 
  Radio,
  Coins,
  Flame,
  Zap,
  History,
  Music
} from 'lucide-react';

export default function App() {
  // Player Identification
  const [currentUserId] = useState(() => {
    const saved = localStorage.getItem('kbc_user_id');
    if (saved) return saved;
    const newId = `p-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    localStorage.setItem('kbc_user_id', newId);
    return newId;
  });

  const [playerName, setPlayerName] = useState(() => localStorage.getItem('kbc_player_name') || 'Hotseat Star');
  const [playerAvatar, setPlayerAvatar] = useState(() => localStorage.getItem('kbc_player_avatar') || '👑');
  const [isMuted, setIsMuted] = useState(false);

  // Game Configuration & State
  const [gameMode, setGameMode] = useState<GameMode>('live_online');
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [activeReaction, setActiveReaction] = useState<string | null>(null);

  // Modals & Drawers
  const [showAudiencePoll, setShowAudiencePoll] = useState(false);
  const [showPhoneFriend, setShowPhoneFriend] = useState(false);
  const [showCheque, setShowCheque] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showMobileLadder, setShowMobileLadder] = useState(false);
  const [showSuperSandook, setShowSuperSandook] = useState(false);
  const [showMahaSawal, setShowMahaSawal] = useState(false);
  const [showPrizePointsModal, setShowPrizePointsModal] = useState(false);
  const [showSessionHistory, setShowSessionHistory] = useState(false);
  const [selectedChequeSession, setSelectedChequeSession] = useState<SessionHistoryEntry | null>(null);
  const [activeBuzzerQuestion, setActiveBuzzerQuestion] = useState(() => getRandomBuzzerQuestion());
  const [isThemePlaying, setIsThemePlaying] = useState(false);
  const [currentBuzzerIdx, setCurrentBuzzerIdx] = useState(0);
  const [amitabhMood, setAmitabhMood] = useState<AmitabhMood>('speaking');
  const [hostSpeech, setHostSpeech] = useState<string | null>(null);

  // Session History persistence
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem('kbc_session_history_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const recordSession = useCallback((entry: {
    playerName: string;
    playerAvatar?: string;
    mode: GameMode;
    prizeMoney: number;
    formattedPrize: string;
    prizePoints: number;
    formattedPoints?: string;
    questionsCleared?: number;
    maxLevel?: number;
    levelReached?: number;
    result?: 'won' | 'walked_away' | 'eliminated';
    status?: 'crorepati' | 'walked_away' | 'eliminated';
    lifelinesUsed: string[];
    superSandookPoints?: number;
  }) => {
    const formattedDate = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const calculatedStatus = entry.status || (entry.result === 'won' ? 'crorepati' : entry.result === 'walked_away' ? 'walked_away' : 'eliminated');

    const newEntry: SessionHistoryEntry = {
      id: `session-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now(),
      formattedDate,
      playerName: entry.playerName,
      playerAvatar: entry.playerAvatar || playerAvatar,
      mode: entry.mode,
      levelReached: entry.levelReached ?? (entry.questionsCleared ? entry.questionsCleared + 1 : 1),
      questionsCleared: entry.questionsCleared ?? 0,
      prizeMoney: entry.prizeMoney,
      formattedPrize: entry.formattedPrize,
      prizePoints: entry.prizePoints,
      formattedPoints: entry.formattedPoints || `${entry.prizePoints.toLocaleString('en-IN')} PTS`,
      status: calculatedStatus,
      result: entry.result || (calculatedStatus === 'crorepati' ? 'won' : calculatedStatus),
      lifelinesUsed: entry.lifelinesUsed,
      superSandookPoints: entry.superSandookPoints
    };
    setSessionHistory((prev) => {
      const updated = [newEntry, ...prev].slice(0, 50);
      try {
        localStorage.setItem('kbc_session_history_v1', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, [playerAvatar]);

  // Milestones & Gamification tracking
  const [earnedAchievements, setEarnedAchievements] = useState<string[]>([]);
  const [superSandookPoints, setSuperSandookPoints] = useState<number>(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [fastAnswersCount, setFastAnswersCount] = useState<number>(0);

  // Leaderboard data
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);

  // WebSocket Connection Ref
  const wsRef = useRef<WebSocket | null>(null);
  const soloTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleToggleTheme = () => {
    sounds.unlockAudio();
    if (isThemePlaying) {
      sounds.stopKbcTheme();
      setIsThemePlaying(false);
    } else {
      setIsThemePlaying(true);
      sounds.playKbcTheme(() => setIsThemePlaying(false));
    }
  };

  const handleTestVoice = () => {
    amitabhHost.unlockVoice();
    sounds.unlockAudio();
    amitabhHost.testVoice();
  };

  const addAchievement = useCallback((badge: string) => {
    setEarnedAchievements((prev) => {
      if (prev.includes(badge)) return prev;
      return [...prev, badge];
    });
  }, []);

  // Save Player info to local storage
  useEffect(() => {
    localStorage.setItem('kbc_player_name', playerName);
  }, [playerName]);

  useEffect(() => {
    localStorage.setItem('kbc_player_avatar', playerAvatar);
  }, [playerAvatar]);

  // Fetch initial leaderboard
  const loadLeaderboard = useCallback(async () => {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboardData(data.leaderboard || []);
      }
    } catch {
      // Fallback
    }
  }, []);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  // Sound Mute Toggle
  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    sounds.setMuted(next);
    amitabhHost.setMuted(next);
  };

  // ----------------------------------------------------
  // WebSocket Setup for Live 2-Player Showdown
  // ----------------------------------------------------
  const connectWebSocket = useCallback(() => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      return wsRef.current;
    }

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    const ws = new WebSocket(`${protocol}//${host}`);

    ws.onopen = () => {
      console.log('Connected to KBC Live Game Show server');
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        handleServerMessage(msg);
      } catch (err) {
        console.error('Error parsing WS message:', err);
      }
    };

    ws.onclose = () => {
      console.log('KBC WebSocket disconnected');
    };

    wsRef.current = ws;
    return ws;
  }, []);

  useEffect(() => {
    connectWebSocket();
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connectWebSocket]);

  const sendWsMessage = (type: string, payload: any = {}) => {
    const ws = wsRef.current || connectWebSocket();
    const data = {
      type,
      roomId: roomState?.roomId,
      playerId: currentUserId,
      payload
    };

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(data));
    } else {
      setTimeout(() => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify(data));
        }
      }, 500);
    }
  };

  // Server message dispatcher
  const handleServerMessage = (msg: any) => {
    switch (msg.type) {
      case 'room_created':
      case 'room_joined':
      case 'room_updated':
        setRoomState(msg.room);
        break;

      case 'countdown_started':
        setRoomState(msg.room);
        setSelectedOption(null);
        sounds.playLock();
        break;

      case 'game_started':
        setRoomState(msg.room);
        setSelectedOption(null);
        sounds.playTick();
        break;

      case 'timer_tick':
        setRoomState((prev) => (prev ? { ...prev, timer: msg.timer } : null));
        break;

      case 'answer_locked':
        setRoomState(msg.room);
        sounds.playLock();
        break;

      case 'all_locked':
        setRoomState(msg.room);
        sounds.playLock();
        break;

      case 'round_reveal': {
        setRoomState(msg.room);
        const correct = msg.room.currentQuestion.correctAnswer;
        const me = msg.room.players.find((p: PlayerState) => p.id === currentUserId);
        if (me?.lockedAnswer === correct) {
          sounds.playCorrect();
          amitabhHost.correctAnswer(msg.room.currentQuestion.formattedPrize);
          if (msg.room.currentQuestion.level === 10 || msg.room.currentQuestion.isMahaSawal) {
            addAchievement('Maha Sawal Victor');
          }
          if (msg.room.currentQuestion.level >= 15) {
            addAchievement('Crorepati');
          }
        } else {
          sounds.playWrong();
          amitabhHost.wrongAnswer(correct);
        }
        break;
      }

      case 'new_question':
        setRoomState(msg.room);
        setSelectedOption(null);
        setShowAudiencePoll(false);
        setShowPhoneFriend(false);
        setQuestionStartTime(Date.now());
        sounds.playTick();
        if (msg.room.currentQuestion.level === 10 || msg.room.currentQuestion.isMahaSawal) {
          amitabhHost.mahaSawalAlert();
        } else if (msg.room.currentQuestion.level === 6 && !msg.room.superSandookDone) {
          setShowSuperSandook(true);
          amitabhHost.superSandookIntro();
        }
        break;

      case 'lifeline_used': {
        setRoomState(msg.room);
        sounds.playLifeline();
        const labels: Record<string, string> = {
          fiftyFifty: '50:50',
          audiencePoll: 'Audience Poll',
          phoneAFriend: 'Phone-a-Friend',
          flipQuestion: 'Ask The Expert'
        };
        amitabhHost.lifelineUsed(labels[msg.lifeline] || msg.lifeline);

        if (msg.lifeline === 'audiencePoll') {
          setShowAudiencePoll(true);
        } else if (msg.lifeline === 'phoneAFriend') {
          setShowPhoneFriend(true);
        }
        break;
      }

      case 'player_quit':
        setRoomState(msg.room);
        sounds.playWrong();
        amitabhHost.walkAway(msg.prize || 'their prize');
        break;

      case 'super_sandook_synced':
        setRoomState(msg.room);
        break;

      case 'game_finished': {
        setRoomState(msg.room);
        setShowCheque(true);
        loadLeaderboard();
        const me = msg.room.players.find((p: PlayerState) => p.id === currentUserId);
        if (me && me.prizeMoney >= 10000000) {
          amitabhHost.crorepatiVictory();
          addAchievement('Crorepati');
        } else if (me && me.prizeMoney > 0) {
          amitabhHost.walkAway(me.formattedPrize);
        }
        break;
      }

      case 'player_reaction':
        setActiveReaction(msg.reaction);
        setTimeout(() => setActiveReaction(null), 2500);
        break;

      case 'error':
        alert(msg.message || 'An error occurred');
        break;
    }
  };

  // ----------------------------------------------------
  // Actions for Online 2-Player
  // ----------------------------------------------------
  const handleCreateRoom = () => {
    sendWsMessage('create_room', {
      name: playerName,
      avatar: playerAvatar,
      mode: 'live_online'
    });
  };

  const handleJoinRoom = (code: string) => {
    sendWsMessage('join_room', {
      name: playerName,
      avatar: playerAvatar,
      roomId: code
    });
  };

  const handleToggleReady = () => {
    sendWsMessage('player_ready');
  };

  const handleSendReaction = (emoji: string) => {
    sendWsMessage('send_reaction', { reaction: emoji });
    setActiveReaction(emoji);
    setTimeout(() => setActiveReaction(null), 2500);
  };

  // ----------------------------------------------------
  // Solo & Local 2-Player (Pass & Play) State Engine
  // ----------------------------------------------------
  const startSoloGame = () => {
    sounds.unlockAudio();
    amitabhHost.unlockVoice();
    sounds.playStart();
    setGameMode('solo');
    setEarnedAchievements([]);
    setFastAnswersCount(0);
    setSuperSandookPoints(0);
    setQuestionStartTime(Date.now());
    amitabhHost.welcome();

    const ladder = generateQuestionLadder();
    const buzzerQ = getRandomBuzzerQuestion();
    setActiveBuzzerQuestion(buzzerQ);
    const firstQ = ladder[0];

    const initialPlayer: PlayerState = {
      id: currentUserId,
      name: playerName,
      avatar: playerAvatar,
      isHost: true,
      isReady: true,
      connected: true,
      currentQuestionIndex: 0,
      prizeMoney: 0,
      formattedPrize: '₹0',
      prizePoints: 0,
      formattedPoints: '0 PTS',
      lifelines: {
        audienceBoard: true,
        sanketSuchak: true,
        mahaFlip: false,
        fiftyFifty: false,
        audiencePoll: true,
        phoneAFriend: true,
        flipQuestion: false
      },
      lockedAnswer: null,
      isEliminated: false,
      hasQuit: false,
      score: 0
    };

    const challengerPlayer: PlayerState = {
      id: 'bot-challenger',
      name: 'Vikram S. (Delhi)',
      avatar: '⚡',
      isHost: false,
      isReady: true,
      connected: true,
      currentQuestionIndex: 0,
      prizeMoney: 0,
      formattedPrize: '₹0',
      prizePoints: 0,
      formattedPoints: '0 PTS',
      lifelines: {
        audienceBoard: true,
        sanketSuchak: true,
        mahaFlip: false,
        fiftyFifty: false,
        audiencePoll: true,
        phoneAFriend: true,
        flipQuestion: false
      },
      lockedAnswer: null,
      isEliminated: false,
      hasQuit: false,
      score: 0
    };

    const newRoom: RoomState = {
      roomId: 'SOLO-HOTSEAT',
      mode: 'solo',
      phase: 'buzzer_round',
      players: [initialPlayer, challengerPlayer],
      questionsLadder: ladder,
      currentQuestionIndex: 0,
      currentQuestion: firstQ,
      timer: 45,
      maxTimer: 45,
      eliminatedOptions: [],
      audiencePoll: null,
      expertAdvice: null
    };

    setRoomState(newRoom);
    setSelectedOption(null);
  };

  const startPassAndPlayGame = (p1Name: string, p2Name: string) => {
    sounds.unlockAudio();
    amitabhHost.unlockVoice();
    sounds.playStart();
    setGameMode('pass_and_play');
    setEarnedAchievements([]);
    setFastAnswersCount(0);
    setSuperSandookPoints(0);
    setQuestionStartTime(Date.now());
    amitabhHost.welcome();

    const ladder = generateQuestionLadder();
    const buzzerQ = getRandomBuzzerQuestion();
    setActiveBuzzerQuestion(buzzerQ);
    const firstQ = ladder[0];

    const p1: PlayerState = {
      id: 'local-p1',
      name: p1Name || 'Player 1',
      avatar: playerAvatar,
      isHost: true,
      isReady: true,
      connected: true,
      currentQuestionIndex: 0,
      prizeMoney: 0,
      formattedPrize: '₹0',
      prizePoints: 0,
      formattedPoints: '0 PTS',
      lifelines: {
        audienceBoard: true,
        sanketSuchak: true,
        mahaFlip: false,
        fiftyFifty: false,
        audiencePoll: true,
        phoneAFriend: true,
        flipQuestion: false
      },
      lockedAnswer: null,
      isEliminated: false,
      hasQuit: false,
      score: 0
    };

    const p2: PlayerState = {
      id: 'local-p2',
      name: p2Name || 'Player 2',
      avatar: '⚡',
      isHost: false,
      isReady: true,
      connected: true,
      currentQuestionIndex: 0,
      prizeMoney: 0,
      formattedPrize: '₹0',
      prizePoints: 0,
      formattedPoints: '0 PTS',
      lifelines: {
        audienceBoard: true,
        sanketSuchak: true,
        mahaFlip: false,
        fiftyFifty: false,
        audiencePoll: true,
        phoneAFriend: true,
        flipQuestion: false
      },
      lockedAnswer: null,
      isEliminated: false,
      hasQuit: false,
      score: 0
    };

    const newRoom: RoomState = {
      roomId: '2P-LOCAL',
      mode: 'pass_and_play',
      phase: 'buzzer_round',
      players: [p1, p2],
      turnPlayerId: 'local-p1',
      questionsLadder: ladder,
      currentQuestionIndex: 0,
      currentQuestion: firstQ,
      timer: 45,
      maxTimer: 45,
      eliminatedOptions: [],
      audiencePoll: null,
      expertAdvice: null
    };

    setRoomState(newRoom);
    setSelectedOption(null);
  };

  const clearSoloTimer = () => {
    if (soloTimerRef.current) {
      clearInterval(soloTimerRef.current);
      soloTimerRef.current = null;
    }
  };

  const startSoloTimer = (duration: number) => {
    clearSoloTimer();
    let remaining = duration;

    soloTimerRef.current = setInterval(() => {
      remaining -= 1;
      setRoomState((prev) => {
        if (!prev || prev.phase !== 'question') return prev;
        if (remaining <= 0) {
          clearSoloTimer();
          handleLocalTimeout();
          return { ...prev, timer: 0 };
        }
        return { ...prev, timer: remaining };
      });
    }, 1000);
  };

  const handleLocalTimeout = () => {
    sounds.playWrong();
    if (roomState) {
      amitabhHost.wrongAnswer(roomState.currentQuestion.correctAnswer);
    }

    setRoomState((prev) => {
      if (!prev) return null;

      const updatedPlayers = prev.players.map((p) => {
        const isTurn = prev.mode === 'pass_and_play' ? p.id === prev.turnPlayerId : true;
        if (isTurn && !p.lockedAnswer) {
          const guaranteed = getGuaranteedPrize(prev.currentQuestionIndex);
          return {
            ...p,
            isAnswerCorrect: false,
            isEliminated: true,
            prizeMoney: guaranteed.prize,
            formattedPrize: guaranteed.formatted,
            prizePoints: guaranteed.prize,
            formattedPoints: `${guaranteed.prize.toLocaleString('en-IN')} PTS`
          };
        }
        return p;
      });

      return {
        ...prev,
        phase: 'reveal',
        lastActionMessage: 'Time is up! Samay Samapt!',
        players: updatedPlayers
      };
    });

    setTimeout(() => {
      handleLocalNextStep();
    }, 3500);
  };

  const handleSelectOption = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!roomState || roomState.phase !== 'question') return;
    setSelectedOption(option);
    sounds.playLock();

    // Fastest Finger check
    const elapsed = Date.now() - questionStartTime;
    if (elapsed < 4000) {
      setFastAnswersCount((prev) => {
        const updated = prev + 1;
        if (updated >= 3) {
          addAchievement('Fastest Finger');
        }
        return updated;
      });
    }

    // Amitabh voice reaction
    amitabhHost.lockAnswer(option);

    if (gameMode === 'live_online') {
      sendWsMessage('lock_answer', { option });
    } else {
      // Solo or Pass & Play local lock
      clearSoloTimer();
      setRoomState((prev) => {
        if (!prev) return null;
        const currentActiveId = prev.mode === 'pass_and_play' ? prev.turnPlayerId : currentUserId;
        const updatedPlayers = prev.players.map((p) =>
          p.id === currentActiveId ? { ...p, lockedAnswer: option } : p
        );
        return {
          ...prev,
          phase: 'locked',
          players: updatedPlayers
        };
      });

      // Reveal after tension suspense
      setTimeout(() => {
        setRoomState((prev) => {
          if (!prev) return null;
          const currentActiveId = prev.mode === 'pass_and_play' ? prev.turnPlayerId : currentUserId;
          const isRight = option === prev.currentQuestion.correctAnswer;

          setTimeout(() => {
            if (isRight) {
              sounds.playSahiJawab();
              amitabhHost.correctAnswer(prev.currentQuestion.formattedPrize);
              if (prev.currentQuestion.level === 10 || prev.currentQuestion.isMahaSawal) {
                addAchievement('Maha Sawal Victor');
              }
              if (prev.currentQuestion.level >= 15) {
                addAchievement('Crorepati');
              }
            } else {
              sounds.playWrong();
              amitabhHost.wrongAnswer(prev.currentQuestion.correctAnswer);
            }
          }, 0);

          const updatedPlayers = prev.players.map((p) => {
            if (p.id === currentActiveId) {
              if (isRight) {
                const points = prev.currentQuestion.prize;
                return {
                  ...p,
                  prizeMoney: points,
                  formattedPrize: prev.currentQuestion.formattedPrize,
                  prizePoints: points,
                  formattedPoints: `${points.toLocaleString('en-IN')} PTS`,
                  currentQuestionIndex: prev.currentQuestionIndex + 1,
                  isAnswerCorrect: true
                };
              } else {
                const guaranteed = getGuaranteedPrize(prev.currentQuestionIndex);
                return {
                  ...p,
                  prizeMoney: guaranteed.prize,
                  formattedPrize: guaranteed.formatted,
                  prizePoints: guaranteed.prize,
                  formattedPoints: `${guaranteed.prize.toLocaleString('en-IN')} PTS`,
                  isEliminated: true,
                  isAnswerCorrect: false
                };
              }
            }
            return p;
          });

          return {
            ...prev,
            phase: 'reveal',
            players: updatedPlayers
          };
        });

        setTimeout(() => {
          handleLocalNextStep();
        }, 4000);
      }, 1800);
    }
  };

  const handleLocalNextStep = () => {
    setRoomState((prev) => {
      if (!prev) return null;
      const currentActiveId = prev.mode === 'pass_and_play' ? prev.turnPlayerId : currentUserId;
      const activePlayer = prev.players.find((p) => p.id === currentActiveId);
      const currentLadder = prev.questionsLadder || PRIMARY_QUESTIONS;

      // If active player eliminated
      if (activePlayer?.isEliminated) {
        // In pass-and-play, if other player is still active, switch turn!
        if (prev.mode === 'pass_and_play') {
          const otherP = prev.players.find((p) => p.id !== currentActiveId);
          if (otherP && !otherP.isEliminated) {
            const nextQIndex = Math.min(prev.currentQuestionIndex + 1, currentLadder.length - 1);
            const nextTimer = nextQIndex >= 10 ? 90 : nextQIndex >= 5 ? 60 : 45;
            setTimeout(() => {
              startSoloTimer(nextTimer);
              setQuestionStartTime(Date.now());
              if (nextQIndex === 9) {
                amitabhHost.mahaSawalAlert();
              }
            }, 0);
            return {
              ...prev,
              phase: 'question',
              turnPlayerId: otherP.id,
              currentQuestionIndex: nextQIndex,
              currentQuestion: currentLadder[nextQIndex],
              timer: nextTimer,
              maxTimer: nextTimer,
              eliminatedOptions: [],
              audiencePoll: null,
              expertAdvice: null
            };
          }
        }

        // Game over
        setTimeout(() => {
          if (activePlayer) {
            recordLeaderboard(activePlayer.name, activePlayer.prizeMoney, activePlayer.formattedPrize, prev.currentQuestionIndex, prev.mode);
            recordSession({
              playerName: activePlayer.name,
              mode: prev.mode,
              prizeMoney: activePlayer.prizeMoney,
              formattedPrize: activePlayer.formattedPrize,
              prizePoints: activePlayer.prizePoints || activePlayer.prizeMoney,
              questionsCleared: prev.currentQuestionIndex,
              maxLevel: 16,
              result: 'eliminated',
              lifelinesUsed: Object.entries(activePlayer.lifelines).filter(([_, v]) => !v).map(([k]) => k)
            });
          }
          setShowCheque(true);
        }, 0);
        return { ...prev, phase: 'game_over' };
      }

      // Padav 1 Milestone: Level 5 cleared (index 4 answered, nextIdx is 5, prize ₹25,000)
      const nextIdx = prev.currentQuestionIndex + 1;
      if (nextIdx === 5 && !prev.mahaSawalDone) {
        setTimeout(() => {
          clearSoloTimer();
          setShowMahaSawal(true);
          amitabhHost.firstPadavAchieved();
        }, 0);
        return {
          ...prev,
          mahaSawalDone: true,
          lastActionMessage: 'Pehla Padav ₹25,000 paar! Ab aayega MAHA SAWAL!'
        };
      }

      // Padav 2 Milestone: Level 10 cleared (index 9 answered, nextIdx is 10, prize ₹5,00,000)
      if (nextIdx === 10 && !prev.superSandookDone) {
        setTimeout(() => {
          clearSoloTimer();
          setShowSuperSandook(true);
          amitabhHost.secondPadavAchieved();
        }, 0);
        return {
          ...prev,
          superSandookDone: true,
          lastActionMessage: 'Doosra Padav ₹5,00,000 paar! Super Sandook Rapid-Fire Unlocked!'
        };
      }

      // If passed final Q16 (Victory!)
      if (nextIdx >= currentLadder.length) {
        setTimeout(() => {
          addAchievement('Perfect Game');
          addAchievement('Crorepati');
          amitabhHost.crorepatiVictory();
          if (activePlayer) {
            recordLeaderboard(activePlayer.name, 70000000, '₹7,00,00,000', 16, prev.mode);
            recordSession({
              playerName: activePlayer.name,
              mode: prev.mode,
              prizeMoney: 70000000,
              formattedPrize: '₹7,00,00,000',
              prizePoints: 70000000 + superSandookPoints,
              questionsCleared: 16,
              maxLevel: 16,
              result: 'won',
              lifelinesUsed: Object.entries(activePlayer.lifelines).filter(([_, v]) => !v).map(([k]) => k)
            });
          }
          setShowCheque(true);
        }, 0);
        return { ...prev, phase: 'victory' };
      }

      // Next Question
      const nextTimer = nextIdx >= 10 ? 90 : nextIdx >= 5 ? 60 : 45;
      setTimeout(() => {
        startSoloTimer(nextTimer);
        setQuestionStartTime(Date.now());
        setSelectedOption(null);
        setShowAudiencePoll(false);
        setShowPhoneFriend(false);
      }, 0);

      // In pass & play, alternate turn
      const nextTurnId = prev.mode === 'pass_and_play'
        ? (prev.turnPlayerId === 'local-p1' ? 'local-p2' : 'local-p1')
        : currentUserId;

      const resetPlayers = prev.players.map((p) => ({
        ...p,
        lockedAnswer: null,
        isAnswerCorrect: null
      }));

      return {
        ...prev,
        phase: 'question',
        turnPlayerId: nextTurnId,
        currentQuestionIndex: nextIdx,
        currentQuestion: currentLadder[nextIdx],
        timer: nextTimer,
        maxTimer: nextTimer,
        eliminatedOptions: [],
        audiencePoll: null,
        expertAdvice: null,
        players: resetPlayers,
        lastActionMessage: `Question ${nextIdx + 1} for ${currentLadder[nextIdx].formattedPrize}`
      };
    });
  };

  const handleBuzzerWinnerSelected = (winnerId: string) => {
    sounds.playVictory();
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 }
    });

    const winnerPlayer = roomState?.players.find((p) => p.id === winnerId) || roomState?.players[0];
    const winnerName = winnerPlayer?.name || 'Player';
    const currentLadder = roomState?.questionsLadder || PRIMARY_QUESTIONS;
    const firstQ = currentLadder[0];
    const initialTimer = 45;

    amitabhHost.speak(
      `Aadarniya deviyo aur sajjano! Fastest Finger First jeetkar hotseat par virajman ho rahe hain humare khiladi ${winnerName}! Khel shuru karte hain!`,
      `Ladies and gentlemen! Winning the Fastest Finger First and taking the Hotseat is ${winnerName}! Let the game begin!`
    );

    startSoloTimer(initialTimer);
    setQuestionStartTime(Date.now());

    setRoomState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        phase: 'question',
        turnPlayerId: winnerId,
        currentQuestionIndex: 0,
        currentQuestion: firstQ,
        timer: initialTimer,
        maxTimer: initialTimer,
        eliminatedOptions: [],
        audiencePoll: null,
        expertAdvice: null,
        lastActionMessage: `Question 1 for ₹1,000 on your screens!`
      };
    });
  };

  const handleMahaSawalComplete = (wonMahaFlip: boolean) => {
    setShowMahaSawal(false);
    if (wonMahaFlip) {
      sounds.playVictory();
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 }
      });
      amitabhHost.speak(
        "Adbhut! Maha Sawal ka sahi uttar dekar aapne jeet li hai MAHA FLIP lifeline!",
        "Spectacular! By answering the Maha Sawal correctly, you have unlocked the Maha Flip lifeline!"
      );
      addAchievement('Maha Sawal Victor');
    } else {
      amitabhHost.speak(
        "Koyi baat nahi! Pehla padav aap jeet chuke hain, aage badhte hain chhathe sawal ki taraf!",
        "Never mind! You have secured the first milestone, let us proceed to Question 6!"
      );
    }

    setRoomState((prev) => {
      if (!prev) return null;
      const currentActiveId = prev.mode === 'pass_and_play' ? prev.turnPlayerId : currentUserId;
      const updatedPlayers = prev.players.map((p) => {
        if (p.id === currentActiveId && wonMahaFlip) {
          return {
            ...p,
            lifelines: {
              ...p.lifelines,
              mahaFlip: true,
              flipQuestion: true
            }
          };
        }
        return p;
      });

      return {
        ...prev,
        players: updatedPlayers,
        mahaSawalDone: true,
        lastActionMessage: wonMahaFlip ? 'Maha Sawal Cleared! Maha Flip Lifeline Won!' : 'Moving to Question 6 (₹50,000)'
      };
    });

    // Resume immediately to Level 6 (Index 5, ₹50,000)
    setTimeout(() => {
      setRoomState((prev) => {
        if (!prev) return null;
        const nextIdx = 5;
        const nextTimer = 60;
        startSoloTimer(nextTimer);
        setQuestionStartTime(Date.now());
        return {
          ...prev,
          phase: 'question',
          currentQuestionIndex: nextIdx,
          currentQuestion: PRIMARY_QUESTIONS[nextIdx],
          timer: nextTimer,
          maxTimer: nextTimer,
          eliminatedOptions: [],
          audiencePoll: null,
          expertAdvice: null,
          lastActionMessage: `Question 6 for ${PRIMARY_QUESTIONS[nextIdx].formattedPrize}`
        };
      });
    }, 1000);
  };

  const handleSuperSandookComplete = (bankedPoints: number, revivedLifeline?: LifelineType) => {
    setShowSuperSandook(false);
    setSuperSandookPoints((prev) => prev + bankedPoints);

    if (bankedPoints >= 50000) {
      addAchievement('Super Sandook Master');
    }

    if (gameMode === 'live_online') {
      sendWsMessage('super_sandook_complete', {
        bankedPoints,
        revivedLifeline
      });
    } else {
      setRoomState((prev) => {
        if (!prev) return null;
        const currentActiveId = prev.mode === 'pass_and_play' ? prev.turnPlayerId : currentUserId;
        const updatedPlayers = prev.players.map((p) => {
          if (p.id === currentActiveId) {
            const newLifelines = { ...p.lifelines };
            if (revivedLifeline === 'fiftyFifty') {
              newLifelines.fiftyFifty = true;
            }
            const updatedPoints = (p.prizePoints || p.prizeMoney) + bankedPoints;
            return {
              ...p,
              superSandookPoints: (p.superSandookPoints || 0) + bankedPoints,
              prizePoints: updatedPoints,
              formattedPoints: `${updatedPoints.toLocaleString('en-IN')} PTS`,
              lifelines: newLifelines
            };
          }
          return p;
        });

        return {
          ...prev,
          players: updatedPlayers,
          superSandookDone: true,
          lastActionMessage: `Super Sandook complete! ${revivedLifeline === 'fiftyFifty' ? '50:50 Lifeline Unlocked!' : `₹${bankedPoints.toLocaleString('en-IN')} Banked!`}`
        };
      });

      // Resume to Level 11 (Index 10, ₹10,00,000) after Padav 2!
      setTimeout(() => {
        setRoomState((prev) => {
          if (!prev) return null;
          const nextIdx = 10;
          const nextTimer = 90;
          startSoloTimer(nextTimer);
          setQuestionStartTime(Date.now());
          return {
            ...prev,
            phase: 'question',
            currentQuestionIndex: nextIdx,
            currentQuestion: PRIMARY_QUESTIONS[nextIdx],
            timer: nextTimer,
            maxTimer: nextTimer,
            eliminatedOptions: [],
            audiencePoll: null,
            expertAdvice: null,
            lastActionMessage: `Question 11 for ${PRIMARY_QUESTIONS[nextIdx].formattedPrize}`
          };
        });
      }, 1000);
    }
  };

  const handleUseLifeline = (type: LifelineType) => {
    if (!roomState || roomState.phase !== 'question') return;

    const labels: Record<string, string> = {
      fiftyFifty: '50:50',
      audiencePoll: 'Audience Board',
      phoneAFriend: 'Sanket Suchak',
      flipQuestion: 'Maha Flip',
      audienceBoard: 'Audience Board',
      sanketSuchak: 'Sanket Suchak',
      mahaFlip: 'Maha Flip'
    };
    amitabhHost.lifelineUsed(labels[type] || type);

    if (gameMode === 'live_online') {
      sendWsMessage('use_lifeline', { lifeline: type });
    } else {
      // Local Lifeline execution
      const currentActiveId = roomState.mode === 'pass_and_play' ? roomState.turnPlayerId : currentUserId;
      const player = roomState.players.find((p) => p.id === currentActiveId);
      if (!player) return;

      const isAvailable = Boolean(player.lifelines[type]);
      if (!isAvailable) return;

      sounds.playLifeline();

      setRoomState((prev) => {
        if (!prev) return null;
        const currentQ = prev.currentQuestion;
        const correct = currentQ.correctAnswer;

        const updatedPlayers = prev.players.map((p) => {
          if (p.id === currentActiveId) {
            const updated = { ...p.lifelines, [type]: false };
            if (type === 'audienceBoard' || type === 'audiencePoll') {
              updated.audienceBoard = false;
              updated.audiencePoll = false;
            }
            if (type === 'sanketSuchak' || type === 'phoneAFriend') {
              updated.sanketSuchak = false;
              updated.phoneAFriend = false;
            }
            if (type === 'mahaFlip' || type === 'flipQuestion') {
              updated.mahaFlip = false;
              updated.flipQuestion = false;
            }
            return { ...p, lifelines: updated };
          }
          return p;
        });

        let elim = prev.eliminatedOptions;
        let poll = prev.audiencePoll;
        let advice = prev.expertAdvice;
        let q = prev.currentQuestion;

        if (type === 'fiftyFifty') {
          const wrong = (['A', 'B', 'C', 'D'] as ('A' | 'B' | 'C' | 'D')[]).filter((o) => o !== correct);
          const shuffled = wrong.sort(() => 0.5 - Math.random());
          elim = [shuffled[0], shuffled[1]];
        } else if (type === 'audienceBoard' || type === 'audiencePoll') {
          const correctWeight = Math.floor(Math.random() * 25) + 60;
          let rem = 100 - correctWeight;
          const others = (['A', 'B', 'C', 'D'] as ('A' | 'B' | 'C' | 'D')[]).filter((o) => o !== correct);
          const w1 = Math.floor(Math.random() * (rem - 4)) + 2;
          rem -= w1;
          const w2 = Math.floor(Math.random() * (rem - 2)) + 1;
          const w3 = rem - w2;

          poll = { A: 0, B: 0, C: 0, D: 0 };
          poll[correct] = correctWeight;
          poll[others[0]] = w1;
          poll[others[1]] = w2;
          poll[others[2]] = w3;
          setShowAudiencePoll(true);
        } else if (type === 'sanketSuchak' || type === 'phoneAFriend') {
          advice = {
            expertName: 'Dr. Anand Sharma',
            expertTitle: 'Trivia Grandmaster & Scholar',
            recommendedOption: correct,
            confidence: 94,
            speech: `Namaste! Sanket Suchak sanket de raha hai ki Option ${correct}: "${currentQ.options[correct]}" hi satya aur sahi uttar hai. Ise lock karein!`
          };
          setShowPhoneFriend(true);
        } else if (type === 'mahaFlip' || type === 'flipQuestion') {
          const flipQ = FLIP_REPLACEMENT_QUESTIONS[currentQ.level];
          if (flipQ) {
            q = flipQ;
            elim = [];
            poll = null;
            advice = null;
          }
        }

        return {
          ...prev,
          players: updatedPlayers,
          currentQuestion: q,
          eliminatedOptions: elim,
          audiencePoll: poll,
          expertAdvice: advice
        };
      });
    }
  };

  const handleQuitGame = () => {
    if (!roomState) return;
    if (confirm('Are you sure you want to quit and walk away with your current prize money?')) {
      if (gameMode === 'live_online') {
        sendWsMessage('quit_game');
      } else {
        clearSoloTimer();
        const currentActiveId = roomState.mode === 'pass_and_play' ? roomState.turnPlayerId : currentUserId;
        const player = roomState.players.find((p) => p.id === currentActiveId);
        const currentLadder = roomState.questionsLadder || PRIMARY_QUESTIONS;
        const currentPrize = roomState.currentQuestionIndex > 0
          ? currentLadder[roomState.currentQuestionIndex - 1].prize
          : 0;
        const formatted = roomState.currentQuestionIndex > 0
          ? currentLadder[roomState.currentQuestionIndex - 1].formattedPrize
          : '₹0';

        amitabhHost.walkAway(formatted);

        if (player) {
          recordLeaderboard(player.name, currentPrize, formatted, roomState.currentQuestionIndex, roomState.mode);
          recordSession({
            playerName: player.name,
            mode: roomState.mode,
            prizeMoney: currentPrize,
            formattedPrize: formatted,
            prizePoints: currentPrize + superSandookPoints,
            questionsCleared: roomState.currentQuestionIndex,
            maxLevel: 16,
            result: 'walked_away',
            lifelinesUsed: Object.entries(player.lifelines).filter(([_, v]) => !v).map(([k]) => k)
          });
        }
        setShowCheque(true);
        setRoomState((prev) => (prev ? { ...prev, phase: 'game_over' } : null));
      }
    }
  };

  const recordLeaderboard = async (
    pName: string,
    prize: number,
    formatted: string,
    cleared: number,
    mode: GameMode
  ) => {
    try {
      await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName: pName,
          prizeMoney: prize,
          formattedPrize: formatted,
          prizePoints: prize + superSandookPoints,
          questionsCleared: cleared,
          superSandookPoints,
          achievements: earnedAchievements,
          mode: mode === 'live_online' ? 'Live 2-Player' : mode === 'pass_and_play' ? 'Local 2-Player' : 'Solo Hotseat'
        })
      });
      loadLeaderboard();
    } catch {}
  };

  const handlePlayAgain = () => {
    setShowCheque(false);
    if (gameMode === 'live_online') {
      sendWsMessage('restart_game');
    } else {
      setRoomState(null);
    }
  };

  // Identify active player
  const activeTurnId = roomState?.mode === 'pass_and_play' ? roomState.turnPlayerId : currentUserId;
  const myPlayer = roomState?.players.find((p) => p.id === activeTurnId) || roomState?.players[0];
  const opponentPlayer = roomState?.players.find((p) => p.id !== activeTurnId);

  return (
    <div
      id="kbc-app-root"
      className="min-h-screen bg-[#030712] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950 font-sans relative overflow-x-hidden"
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Universal Navigation Header */}
      <header
        id="kbc-main-header"
        className="w-full border-b border-amber-500/20 bg-slate-950/90 backdrop-blur-md px-4 py-3 sticky top-0 z-40 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          {roomState && (
            <button
              id="back-to-lobby-btn"
              onClick={() => {
                if (confirm('Leave current show and return to lobby?')) {
                  clearSoloTimer();
                  setRoomState(null);
                }
              }}
              title="Return to Studio Lobby"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <div className="flex items-center space-x-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center font-cinzel font-bold text-slate-950 text-sm shadow-md">
              KBC
            </span>
            <div>
              <h1 className="font-cinzel font-extrabold text-sm sm:text-base text-amber-300 tracking-wider">
                KAUN BANEGA CROREPATI
              </h1>
              <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                {gameMode === 'live_online' ? (
                  <span className="flex items-center text-emerald-400 font-semibold">
                    <Radio className="w-2.5 h-2.5 mr-1 animate-pulse" />
                    LIVE 2-PLAYER
                  </span>
                ) : gameMode === 'pass_and_play' ? (
                  <span className="text-cyan-400 font-semibold">2-PLAYER HOTSEAT</span>
                ) : (
                  <span className="text-amber-400 font-semibold">SOLO HOTSEAT</span>
                )}
                {roomState?.roomId && (
                  <>
                    <span>•</span>
                    <span className="font-rajdhani font-bold text-slate-300">
                      ROOM: {roomState.roomId}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Reaction Trigger for Live Mode */}
          {roomState && roomState.phase === 'question' && (
            <div className="hidden sm:flex items-center space-x-1 bg-slate-900/80 px-2 py-1 rounded-xl border border-slate-800">
              {['👏', '🤯', '🔥', '🏆', '🤔'].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleSendReaction(emoji)}
                  className="hover:scale-125 transition-transform text-sm p-1"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          {/* KBC Original Theme Toggle */}
          <button
            id="theme-music-toggle-btn"
            onClick={handleToggleTheme}
            title={isThemePlaying ? 'Stop KBC Theme Music' : 'Play Iconic KBC Original Theme Music'}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
              isThemePlaying
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30 animate-pulse'
                : 'bg-slate-900 border-amber-500/30 text-amber-300 hover:border-amber-400'
            }`}
          >
            <Music className={`w-3.5 h-3.5 ${isThemePlaying ? 'text-slate-950 animate-spin' : 'text-amber-400'}`} />
            <span className="hidden sm:inline font-rajdhani">{isThemePlaying ? 'Theme Playing' : 'KBC Theme'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={toggleMute}
            title={isMuted ? 'Unmute Game Sounds' : 'Mute Sounds'}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Points & Prize Ladder Button */}
          <button
            id="header-points-ladder-btn"
            onClick={() => setShowPrizePointsModal(true)}
            title="View KBC 1:1 Points Ladder & Rules"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-colors"
          >
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline font-rajdhani">Points Ladder</span>
          </button>

          {/* Session History Button */}
          <button
            id="header-history-btn"
            onClick={() => setShowSessionHistory(true)}
            title="View Past Game Sessions & Certificates"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-colors"
          >
            <History className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline font-rajdhani">History</span>
            {sessionHistory.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center">
                {sessionHistory.length}
              </span>
            )}
          </button>

          {/* Super Sandook Quick Access Button in Game */}
          {roomState && (
            <button
              id="header-super-sandook-btn"
              onClick={() => {
                amitabhHost.superSandookIntro();
                setShowSuperSandook(true);
              }}
              title="Open Super Sandook Rapid Fire"
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-600/30 to-yellow-600/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:border-amber-300 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden md:inline font-rajdhani">Super Sandook</span>
            </button>
          )}

          {/* Leaderboard Button */}
          <button
            id="header-leaderboard-btn"
            onClick={() => setShowLeaderboard(true)}
            title="View Hall of Fame"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-colors"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline font-rajdhani">Hall of Fame</span>
          </button>

          {/* Mobile Money Ladder Button */}
          {roomState && (
            <button
              id="mobile-ladder-toggle-btn"
              onClick={() => setShowMobileLadder(true)}
              className="lg:hidden flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold font-rajdhani"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Ladder</span>
            </button>
          )}

          {/* Quit Button */}
          {roomState && roomState.phase === 'question' && (
            <button
              id="walk-away-btn"
              onClick={handleQuitGame}
              title="Walk away with current winnings"
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/60 text-xs font-semibold font-rajdhani"
            >
              <DoorOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Walk Away</span>
            </button>
          )}
        </div>
      </header>

      {/* Persistent Host Voice Bar (Amitabh Bachchan Sound & Subtitles) */}
      <HostVoiceBar isMuted={isMuted} onToggleMute={toggleMute} />

      {/* Floating Live Reaction Banner */}
      {activeReaction && (
        <div className="fixed top-20 right-6 z-50 animate-bounce text-4xl p-2 bg-slate-900/80 rounded-2xl border border-amber-500/40 shadow-2xl backdrop-blur-sm">
          {activeReaction}
        </div>
      )}

      {/* Main Dynamic Viewport */}
      <main className="flex-grow flex items-center justify-center p-3 sm:p-6 w-full max-w-7xl mx-auto">
        {!roomState || roomState.phase === 'lobby' ? (
          <LiveMultiplayerLobby
            mode={gameMode}
            onSelectMode={(m) => setGameMode(m)}
            playerName={playerName}
            setPlayerName={setPlayerName}
            playerAvatar={playerAvatar}
            setPlayerAvatar={setPlayerAvatar}
            roomState={roomState}
            currentUserId={currentUserId}
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            onToggleReady={handleToggleReady}
            onStartSoloGame={startSoloGame}
            onStartPassAndPlay={startPassAndPlayGame}
            onOpenLeaderboard={() => setShowLeaderboard(true)}
            onOpenHistory={() => setShowSessionHistory(true)}
            sessionCount={sessionHistory.length}
            onPlayTheme={handleToggleTheme}
            isThemePlaying={isThemePlaying}
            onTestVoice={handleTestVoice}
          />
        ) : roomState.phase === 'buzzer_round' ? (
          /* Fastest Finger First Buzzer Arena */
          <div className="w-full flex flex-col items-center justify-center py-2">
            <FastestFingerBuzzer
              question={activeBuzzerQuestion || BUZZER_QUESTIONS[currentBuzzerIdx % BUZZER_QUESTIONS.length]}
              players={roomState.players}
              currentUserId={currentUserId}
              isMultiplayer={gameMode === 'live_online'}
              onSelectHotseatWinner={handleBuzzerWinnerSelected}
            />
          </div>
        ) : roomState.phase === 'countdown' ? (
          /* Live Countdown Tension Studio Screen */
          <div className="flex flex-col items-center justify-center text-center py-16 space-y-6">
            <div className="w-24 h-24 rounded-3xl bg-amber-500/10 border-2 border-amber-500/50 flex items-center justify-center text-5xl font-extrabold text-amber-400 font-rajdhani shadow-2xl animate-pulse">
              3
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-cinzel tracking-wider">
                Locking in Contestants...
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {roomState.lastActionMessage || 'Kaun Banega Crorepati Live Showdown is starting!'}
              </p>
            </div>
          </div>
        ) : (
          /* Active Gameplay Screen (Question, Lifelines, Timer, Players) */
          <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6 relative">
            {/* Live Studio Audience Ambient Layer */}
            <StudioAudience
              state={
                roomState.phase === 'locked'
                  ? 'tense'
                  : roomState.phase === 'reveal'
                  ? 'cheering'
                  : 'idle'
              }
            />

            {/* Left/Center Area: Stage, Players, Timer, Question, Lifelines */}
            <div className="flex-grow w-full flex flex-col space-y-4 sm:space-y-6 relative z-10">
              {/* Amitabh Host Doodle Header on Stage */}
              <div className="flex items-center justify-center -mb-1">
                <AmitabhDoodle
                  mood={
                    roomState.phase === 'locked'
                      ? 'locking'
                      : roomState.phase === 'reveal'
                      ? 'celebrating'
                      : 'speaking'
                  }
                  size="sm"
                  speechText={
                    roomState.lastActionMessage ||
                    `Sawal ${roomState.currentQuestion.level} aapke screen par yeh raha...`
                  }
                />
              </div>

              {/* Contestant Status & Timer Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between p-3.5 rounded-2xl bg-slate-900/80 border border-amber-500/30 gap-3 backdrop-blur-md">
                {/* Active Player Card */}
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner">
                    {myPlayer?.avatar || playerAvatar}
                  </div>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-slate-200 text-sm">
                        {myPlayer?.name || playerName}
                      </span>
                      {roomState.mode === 'pass_and_play' && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-bold">
                          Turn
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-slate-400">Current Prize:</span>
                      <span className="font-rajdhani font-extrabold text-amber-400">
                        {myPlayer?.formattedPrize || '₹0'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Central Timer */}
                <div className="flex-shrink-0">
                  <TimerGauge
                    timer={roomState.timer}
                    maxTimer={roomState.maxTimer}
                    isActive={roomState.phase === 'question'}
                  />
                </div>

                {/* Opponent / Co-player status in 2-Player mode */}
                {opponentPlayer && (
                  <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                    <div className="text-right">
                      <span className="font-bold text-slate-200 text-sm block">
                        {opponentPlayer.name}
                      </span>
                      <span className="text-xs font-rajdhani font-bold text-cyan-400">
                        {opponentPlayer.formattedPrize || '₹0'}
                      </span>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-2xl">
                      {opponentPlayer.avatar}
                    </div>
                  </div>
                )}
              </div>

              {/* Lifeline Bar */}
              <LifelineBar
                lifelines={myPlayer?.lifelines || {
                  audienceBoard: true,
                  sanketSuchak: true,
                  mahaFlip: false,
                  fiftyFifty: false,
                  audiencePoll: true,
                  phoneAFriend: true,
                  flipQuestion: false
                }}
                disabled={
                  roomState.phase !== 'question' ||
                  Boolean(myPlayer?.lockedAnswer) ||
                  Boolean(myPlayer?.isEliminated)
                }
                onUseLifeline={handleUseLifeline}
              />

              {/* Question & Options */}
              <QuestionCard
                question={roomState.currentQuestion}
                selectedOption={selectedOption || myPlayer?.lockedAnswer || null}
                onSelectOption={handleSelectOption}
                eliminatedOptions={roomState.eliminatedOptions}
                isLocked={roomState.phase === 'locked' || Boolean(myPlayer?.lockedAnswer)}
                isRevealed={roomState.phase === 'reveal'}
                audiencePoll={roomState.audiencePoll}
                disabled={
                  roomState.phase !== 'question' ||
                  Boolean(myPlayer?.lockedAnswer) ||
                  Boolean(myPlayer?.isEliminated)
                }
                playerTwoSelection={opponentPlayer?.lockedAnswer || null}
              />

              {/* Status banner or notification */}
              {roomState.lastActionMessage && (
                <div className="text-center text-xs text-amber-300/90 font-medium py-1">
                  {roomState.lastActionMessage}
                </div>
              )}
            </div>

            {/* Right Desktop Sidebar: Prize Money Pyramid */}
            <div className="hidden lg:block flex-shrink-0">
              <MoneyLadder currentQuestionIndex={roomState.currentQuestionIndex} />
            </div>
          </div>
        )}
      </main>

      {/* Mobile Drawer for Money Ladder */}
      {showMobileLadder && roomState && (
        <div
          id="mobile-ladder-modal"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 bg-black/80 backdrop-blur-sm lg:hidden"
        >
          <div className="w-full max-w-md">
            <MoneyLadder
              currentQuestionIndex={roomState.currentQuestionIndex}
              isMobileDrawer={true}
              onCloseMobile={() => setShowMobileLadder(false)}
            />
          </div>
        </div>
      )}

      {/* Lifeline Modals */}
      {showAudiencePoll && roomState?.audiencePoll && (
        <AudiencePollModal
          poll={roomState.audiencePoll}
          onClose={() => setShowAudiencePoll(false)}
        />
      )}

      {showPhoneFriend && roomState?.expertAdvice && (
        <PhoneFriendModal
          advice={roomState.expertAdvice}
          onClose={() => setShowPhoneFriend(false)}
        />
      )}

      {/* Super Sandook Rapid-Fire Modal (After Padav 2) */}
      {showSuperSandook && (
        <SuperSandookModal
          currentLifelines={
            myPlayer?.lifelines || {
              fiftyFifty: false,
              audiencePoll: true,
              phoneAFriend: true,
              flipQuestion: false,
              audienceBoard: true,
              sanketSuchak: true,
              mahaFlip: false
            }
          }
          onComplete={handleSuperSandookComplete}
        />
      )}

      {/* Maha Sawal Modal (After Padav 1 - Unlocks Maha Flip Lifeline) */}
      {showMahaSawal && (
        <MahaSawalModal
          isOpen={showMahaSawal}
          onComplete={handleMahaSawalComplete}
        />
      )}

      {/* Official KBC 1:1 Prize Points Ladder Modal */}
      {showPrizePointsModal && (
        <PrizePointsModal
          onClose={() => setShowPrizePointsModal(false)}
          currentLevel={roomState?.currentQuestion ? roomState.currentQuestion.level : 1}
        />
      )}

      {/* Official Ceremonial Bank Cheque Modal (Win / Walk-away / Elimination) */}
      {showCheque && (
        <KbcChequeModal
          playerName={selectedChequeSession?.playerName || myPlayer?.name || playerName}
          prizeMoney={selectedChequeSession?.prizeMoney ?? (myPlayer?.prizeMoney || 0)}
          formattedPrize={selectedChequeSession?.formattedPrize || myPlayer?.formattedPrize || '₹0'}
          prizePoints={selectedChequeSession ? (selectedChequeSession.prizePoints || selectedChequeSession.prizeMoney) : ((myPlayer?.prizeMoney || 0) + superSandookPoints)}
          achievements={earnedAchievements}
          questionsCleared={selectedChequeSession?.questionsCleared ?? (roomState?.currentQuestionIndex || 0)}
          onPlayAgain={() => {
            setSelectedChequeSession(null);
            handlePlayAgain();
          }}
          onViewLeaderboard={() => {
            setShowCheque(false);
            setSelectedChequeSession(null);
            setShowLeaderboard(true);
          }}
          onClose={() => {
            setShowCheque(false);
            setSelectedChequeSession(null);
          }}
        />
      )}

      {/* Global Leaderboard Modal */}
      {showLeaderboard && (
        <LeaderboardModal
          entries={leaderboardData}
          onClose={() => setShowLeaderboard(false)}
        />
      )}

      {/* Session History Modal */}
      {showSessionHistory && (
        <SessionHistoryModal
          sessions={sessionHistory}
          onClose={() => setShowSessionHistory(false)}
          onViewCheque={(session) => {
            setSelectedChequeSession(session);
            setShowSessionHistory(false);
            setShowCheque(true);
          }}
          onClearHistory={() => {
            setSessionHistory([]);
            try {
              localStorage.removeItem('kbc_session_history_v1');
            } catch {}
          }}
        />
      )}

      {/* Minimal Footer */}
      <footer className="w-full py-2.5 px-4 text-center text-[11px] text-slate-500 border-t border-slate-900 bg-slate-950/60">
        KBC Live Game Show Clone • Real-Time Synchronized Dual Hotseat • All 4 Lifelines Active
      </footer>
    </div>
  );
}
