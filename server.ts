import express from 'express';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import { 
  PRIMARY_QUESTIONS, 
  FLIP_REPLACEMENT_QUESTIONS 
} from './src/data/questions';
import { 
  Question, 
  RoomState, 
  PlayerState, 
  AudiencePollResult, 
  ExpertAdvice, 
  LeaderboardEntry,
  PRIZE_LADDER,
  getGuaranteedPrize 
} from './src/types';

interface ExtendedWebSocket extends WebSocket {
  roomId?: string;
  playerId?: string;
  isAlive?: boolean;
}

const app = express();
app.use(express.json());
const PORT = 3000;
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// In-memory Leaderboard with pre-seeded hall of fame & achievements
let leaderboard: LeaderboardEntry[] = [
  {
    id: 'lb-1',
    playerName: 'Harshvardhan N.',
    prizeMoney: 70000000,
    formattedPrize: '₹7,00,00,000',
    prizePoints: 70000000,
    formattedPoints: '7,00,00,000 PTS',
    questionsCleared: 16,
    mode: 'Live 2-Player',
    accuracy: '100%',
    achievements: ['Perfect Game', 'Crorepati', 'Fastest Finger', 'Maha Sawal Victor'],
    timestamp: Date.now() - 86400000 * 2,
    formattedDate: '2 days ago'
  },
  {
    id: 'lb-2',
    playerName: 'Sushil Kumar',
    prizeMoney: 50000000,
    formattedPrize: '₹5,00,00,000',
    prizePoints: 50000000,
    formattedPoints: '5,00,00,000 PTS',
    questionsCleared: 15,
    mode: 'Live 2-Player',
    accuracy: '93%',
    achievements: ['Crorepati', 'Maha Sawal Victor', 'Super Sandook Master'],
    timestamp: Date.now() - 86400000 * 5,
    formattedDate: '5 days ago'
  },
  {
    id: 'lb-3',
    playerName: 'Sunmeet Kaur',
    prizeMoney: 10000000,
    formattedPrize: '₹1,00,00,000',
    prizePoints: 10000000,
    formattedPoints: '1,00,00,000 PTS',
    questionsCleared: 15,
    mode: 'Solo Hotseat',
    accuracy: '100%',
    achievements: ['Crorepati', 'Maha Sawal Victor'],
    timestamp: Date.now() - 86400000 * 8,
    formattedDate: '1 week ago'
  },
  {
    id: 'lb-4',
    playerName: 'Arjun & Neha',
    prizeMoney: 2500000,
    formattedPrize: '₹25,00,000',
    prizePoints: 2500000,
    formattedPoints: '25,00,000 PTS',
    questionsCleared: 13,
    mode: 'Live 2-Player',
    accuracy: '92%',
    achievements: ['Fastest Finger', 'Maha Sawal Victor', 'Super Sandook Master'],
    timestamp: Date.now() - 86400000 * 12,
    formattedDate: '2 weeks ago'
  },
  {
    id: 'lb-5',
    playerName: 'Babita Tade',
    prizeMoney: 10000000,
    formattedPrize: '₹1,00,00,000',
    prizePoints: 10000000,
    formattedPoints: '1,00,00,000 PTS',
    questionsCleared: 15,
    mode: 'Solo Hotseat',
    accuracy: '100%',
    achievements: ['Crorepati', 'Maha Sawal Victor', 'Lifeline Maestro'],
    timestamp: Date.now() - 86400000 * 15,
    formattedDate: '2 weeks ago'
  }
];

// Active Game Rooms
const rooms = new Map<string, {
  state: RoomState;
  timerInterval?: NodeJS.Timeout | null;
  phaseTimeout?: NodeJS.Timeout | null;
}>();

function getTimerForLevel(level: number): number {
  if (level <= 5) return 45;
  if (level <= 10) return 60;
  return 90;
}

function broadcastToRoom(roomId: string, type: string, payload: any) {
  const message = JSON.stringify({ type, ...payload });
  wss.clients.forEach((client: ExtendedWebSocket) => {
    if (client.readyState === WebSocket.OPEN && client.roomId === roomId) {
      client.send(message);
    }
  });
}

function stopRoomTimers(roomId: string) {
  const room = rooms.get(roomId);
  if (room) {
    if (room.timerInterval) {
      clearInterval(room.timerInterval);
      room.timerInterval = null;
    }
    if (room.phaseTimeout) {
      clearTimeout(room.phaseTimeout);
      room.phaseTimeout = null;
    }
  }
}

function startQuestionTimer(roomId: string) {
  stopRoomTimers(roomId);
  const room = rooms.get(roomId);
  if (!room) return;

  room.timerInterval = setInterval(() => {
    const currentRoom = rooms.get(roomId);
    if (!currentRoom || currentRoom.state.phase !== 'question') {
      stopRoomTimers(roomId);
      return;
    }

    if (currentRoom.state.timer > 0) {
      currentRoom.state.timer -= 1;
      broadcastToRoom(roomId, 'timer_tick', { timer: currentRoom.state.timer });
    } else {
      // Time is up!
      stopRoomTimers(roomId);
      handleQuestionTimeout(roomId);
    }
  }, 1000);
}

function handleQuestionTimeout(roomId: string) {
  const room = rooms.get(roomId);
  if (!room) return;

  room.state.phase = 'reveal';
  room.state.lastActionMessage = 'Samay Samapt! (Time is up!)';

  // Mark un-locked players as timeout / incorrect
  room.state.players.forEach(p => {
    if (!p.hasQuit && !p.isEliminated) {
      if (!p.lockedAnswer) {
        p.isAnswerCorrect = false;
        p.isEliminated = true;
      } else {
        p.isAnswerCorrect = p.lockedAnswer === room.state.currentQuestion.correctAnswer;
        if (!p.isAnswerCorrect) {
          p.isEliminated = true;
        }
      }
    }
  });

  broadcastToRoom(roomId, 'round_reveal', { room: room.state });
  scheduleNextStep(roomId);
}

function evaluateAnswers(roomId: string) {
  const room = rooms.get(roomId);
  if (!room) return;

  stopRoomTimers(roomId);
  room.state.phase = 'reveal';

  const correct = room.state.currentQuestion.correctAnswer;

  room.state.players.forEach(p => {
    if (!p.hasQuit && !p.isEliminated) {
      const isRight = p.lockedAnswer === correct;
      p.isAnswerCorrect = isRight;

      if (isRight) {
        p.prizeMoney = room.state.currentQuestion.prize;
        p.formattedPrize = room.state.currentQuestion.formattedPrize;
        p.currentQuestionIndex += 1;
        p.score += 100 + room.state.timer * 5;
      } else {
        p.isEliminated = true;
        // Fall back to guaranteed checkpoint prize
        const guaranteed = getGuaranteedPrize(room.state.currentQuestionIndex);
        p.prizeMoney = guaranteed.prize;
        p.formattedPrize = guaranteed.formatted;
      }
    }
  });

  broadcastToRoom(roomId, 'round_reveal', { room: room.state });
  scheduleNextStep(roomId);
}

function scheduleNextStep(roomId: string) {
  const room = rooms.get(roomId);
  if (!room) return;

  room.phaseTimeout = setTimeout(() => {
    const currentRoom = rooms.get(roomId);
    if (!currentRoom) return;

    const activePlayers = currentRoom.state.players.filter(p => !p.isEliminated && !p.hasQuit);

    // If no active players left, game over
    if (activePlayers.length === 0) {
      finishGame(roomId, 'All players were eliminated!');
      return;
    }

    // If reached level 16 (index 15) and passed
    const nextIdx = currentRoom.state.currentQuestionIndex + 1;
    if (nextIdx >= PRIMARY_QUESTIONS.length) {
      finishGame(roomId, 'Incredible! You have become a Crorepati (₹7 Crore)!');
      return;
    }

    // Advance to next question!
    currentRoom.state.currentQuestionIndex = nextIdx;
    currentRoom.state.currentQuestion = PRIMARY_QUESTIONS[nextIdx];
    currentRoom.state.phase = 'question';
    currentRoom.state.eliminatedOptions = [];
    currentRoom.state.audiencePoll = null;
    currentRoom.state.expertAdvice = null;
    currentRoom.state.flippedQuestion = false;
    currentRoom.state.maxTimer = getTimerForLevel(PRIMARY_QUESTIONS[nextIdx].level);
    currentRoom.state.timer = currentRoom.state.maxTimer;
    currentRoom.state.lastActionMessage = `Question ${nextIdx + 1} for ${PRIMARY_QUESTIONS[nextIdx].formattedPrize}`;

    currentRoom.state.players.forEach(p => {
      p.lockedAnswer = null;
      p.isAnswerCorrect = null;
    });

    broadcastToRoom(roomId, 'new_question', { room: currentRoom.state });
    startQuestionTimer(roomId);
  }, 4500);
}

function finishGame(roomId: string, reason: string) {
  stopRoomTimers(roomId);
  const room = rooms.get(roomId);
  if (!room) return;

  room.state.phase = 'game_over';
  room.state.lastActionMessage = reason;

  // Determine top player/winner
  let highestPrize = -1;
  let winner: PlayerState | null = null;

  room.state.players.forEach(p => {
    if (p.prizeMoney > highestPrize) {
      highestPrize = p.prizeMoney;
      winner = p;
    }
  });

  room.state.winnerId = winner ? (winner as PlayerState).id : null;

  // Record to leaderboard if prize won > 0
  room.state.players.forEach(p => {
    if (p.prizeMoney > 0) {
      const achievements: string[] = [];
      if (p.currentQuestionIndex >= 16) achievements.push('Perfect Game');
      if (p.prizeMoney >= 10000000) achievements.push('Crorepati');
      if (p.currentQuestionIndex >= 10) achievements.push('Maha Sawal Victor');
      if (p.superSandookPoints && p.superSandookPoints >= 50000) achievements.push('Super Sandook Master');
      if (p.score > 200) achievements.push('Fastest Finger');

      const entry: LeaderboardEntry = {
        id: `lb-${Date.now()}-${p.id}`,
        playerName: p.name,
        prizeMoney: p.prizeMoney,
        formattedPrize: p.formattedPrize || '₹0',
        prizePoints: p.prizePoints || p.prizeMoney,
        formattedPoints: `${(p.prizePoints || p.prizeMoney).toLocaleString('en-IN')} PTS`,
        questionsCleared: p.currentQuestionIndex,
        mode: room.state.mode === 'live_online' ? 'Live 2-Player' : 'Solo Hotseat',
        accuracy: `${Math.round((p.currentQuestionIndex / 16) * 100)}%`,
        achievements,
        timestamp: Date.now(),
        formattedDate: 'Just now'
      };
      leaderboard.unshift(entry);
      if (leaderboard.length > 50) leaderboard.pop();
    }
  });

  broadcastToRoom(roomId, 'game_finished', { room: room.state });
}

// REST APIs
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', activeRooms: rooms.size });
});

app.get('/api/leaderboard', (req, res) => {
  res.json({ leaderboard });
});

app.post('/api/leaderboard', (req, res) => {
  const { 
    playerName, 
    prizeMoney, 
    formattedPrize, 
    prizePoints,
    questionsCleared, 
    mode, 
    achievements = [] 
  } = req.body;

  if (!playerName) {
    return res.status(400).json({ error: 'Player name required' });
  }

  const pPoints = prizePoints !== undefined ? prizePoints : (prizeMoney || 0);

  // Automatic achievement milestone check
  const finalAchievements = Array.isArray(achievements) ? [...achievements] : [];
  if ((questionsCleared || 0) >= 16 && !finalAchievements.includes('Perfect Game')) {
    finalAchievements.push('Perfect Game');
  }
  if ((prizeMoney || 0) >= 10000000 && !finalAchievements.includes('Crorepati')) {
    finalAchievements.push('Crorepati');
  }
  if ((questionsCleared || 0) >= 10 && !finalAchievements.includes('Maha Sawal Victor')) {
    finalAchievements.push('Maha Sawal Victor');
  }
  if (req.body.superSandookPoints >= 50000 && !finalAchievements.includes('Super Sandook Master')) {
    finalAchievements.push('Super Sandook Master');
  }

  const entry: LeaderboardEntry = {
    id: `lb-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    playerName,
    prizeMoney: prizeMoney || 0,
    formattedPrize: formattedPrize || '₹0',
    prizePoints: pPoints,
    formattedPoints: `${pPoints.toLocaleString('en-IN')} PTS`,
    questionsCleared: questionsCleared || 0,
    mode: mode || 'Solo Hotseat',
    accuracy: `${Math.round(((questionsCleared || 0) / 16) * 100)}%`,
    achievements: finalAchievements,
    timestamp: Date.now(),
    formattedDate: 'Just now'
  };

  leaderboard.unshift(entry);
  if (leaderboard.length > 50) leaderboard.pop();

  res.json({ success: true, entry, leaderboard });
});

// WebSocket Event Handling
wss.on('connection', (ws: ExtendedWebSocket) => {
  ws.isAlive = true;

  ws.on('message', (raw: string) => {
    try {
      const data = JSON.parse(raw);
      const { type, roomId, playerId, payload } = data;

      switch (type) {
        case 'create_room': {
          const generatedRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();
          const pId = playerId || `p-${Date.now()}`;
          const initialQuestion = PRIMARY_QUESTIONS[0];

          const newPlayer: PlayerState = {
            id: pId,
            name: payload?.name || 'Player 1',
            avatar: payload?.avatar || '🌟',
            isHost: true,
            isReady: false,
            connected: true,
            currentQuestionIndex: 0,
            prizeMoney: 0,
            formattedPrize: '₹0',
            prizePoints: 0,
            formattedPoints: '0 PTS',
            lifelines: {
              fiftyFifty: false,
              audiencePoll: true,
              phoneAFriend: true,
              flipQuestion: false,
              audienceBoard: true,
              sanketSuchak: true,
              mahaFlip: false
            },
            lockedAnswer: null,
            isEliminated: false,
            hasQuit: false,
            score: 0
          };

          const newRoomState: RoomState = {
            roomId: generatedRoomId,
            mode: payload?.mode || 'live_online',
            phase: 'lobby',
            players: [newPlayer],
            currentQuestionIndex: 0,
            currentQuestion: initialQuestion,
            timer: getTimerForLevel(1),
            maxTimer: getTimerForLevel(1),
            eliminatedOptions: [],
            audiencePoll: null,
            expertAdvice: null,
            flippedQuestion: false
          };

          rooms.set(generatedRoomId, { state: newRoomState });
          ws.roomId = generatedRoomId;
          ws.playerId = pId;

          ws.send(JSON.stringify({
            type: 'room_created',
            roomId: generatedRoomId,
            playerId: pId,
            room: newRoomState
          }));
          break;
        }

        case 'join_room': {
          const targetRoomId = (roomId || '').toUpperCase();
          const targetRoom = rooms.get(targetRoomId);

          if (!targetRoom) {
            ws.send(JSON.stringify({ type: 'error', message: `Room "${targetRoomId}" not found.` }));
            return;
          }

          if (targetRoom.state.players.length >= 2 && !targetRoom.state.players.some(p => p.id === playerId)) {
            ws.send(JSON.stringify({ type: 'error', message: 'Room is already full with 2 players.' }));
            return;
          }

          const existingPlayer = targetRoom.state.players.find(p => p.id === playerId);
          let pId = playerId;

          if (existingPlayer) {
            existingPlayer.connected = true;
            if (payload?.name) existingPlayer.name = payload.name;
          } else {
            pId = `p-${Date.now()}`;
            const secondPlayer: PlayerState = {
              id: pId,
              name: payload?.name || 'Player 2',
              avatar: payload?.avatar || '⚡',
              isHost: false,
              isReady: false,
              connected: true,
              currentQuestionIndex: 0,
              prizeMoney: 0,
              formattedPrize: '₹0',
              prizePoints: 0,
              formattedPoints: '0 PTS',
              lifelines: {
                fiftyFifty: false,
                audiencePoll: true,
                phoneAFriend: true,
                flipQuestion: false,
                audienceBoard: true,
                sanketSuchak: true,
                mahaFlip: false
              },
              lockedAnswer: null,
              isEliminated: false,
              hasQuit: false,
              score: 0
            };
            targetRoom.state.players.push(secondPlayer);
          }

          ws.roomId = targetRoomId;
          ws.playerId = pId;

          broadcastToRoom(targetRoomId, 'room_updated', {
            room: targetRoom.state,
            message: `${payload?.name || 'Player'} joined the room!`
          });

          ws.send(JSON.stringify({
            type: 'room_joined',
            roomId: targetRoomId,
            playerId: pId,
            room: targetRoom.state
          }));
          break;
        }

        case 'player_ready': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          const room = rooms.get(ws.roomId)!;
          const player = room.state.players.find(p => p.id === ws.playerId);
          if (player) {
            player.isReady = payload?.isReady !== undefined ? payload.isReady : !player.isReady;
          }

          // Check if game should start
          const allReady = room.state.players.length === 2 && room.state.players.every(p => p.isReady);
          if (allReady) {
            room.state.phase = 'countdown';
            room.state.lastActionMessage = 'Starting Kaun Banega Crorepati Live Showdown!';
            broadcastToRoom(ws.roomId, 'countdown_started', { room: room.state });

            setTimeout(() => {
              const currentRoom = rooms.get(ws.roomId!);
              if (!currentRoom) return;
              currentRoom.state.phase = 'question';
              currentRoom.state.currentQuestionIndex = 0;
              currentRoom.state.currentQuestion = PRIMARY_QUESTIONS[0];
              currentRoom.state.maxTimer = getTimerForLevel(1);
              currentRoom.state.timer = currentRoom.state.maxTimer;
              currentRoom.state.lastActionMessage = 'First Question for ₹1,000 on your screens!';

              broadcastToRoom(ws.roomId!, 'game_started', { room: currentRoom.state });
              startQuestionTimer(ws.roomId!);
            }, 3000);
          } else {
            broadcastToRoom(ws.roomId, 'room_updated', { room: room.state });
          }
          break;
        }

        case 'lock_answer': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          const room = rooms.get(ws.roomId)!;
          if (room.state.phase !== 'question') return;

          const player = room.state.players.find(p => p.id === ws.playerId);
          if (!player || player.isEliminated || player.hasQuit || player.lockedAnswer) return;

          player.lockedAnswer = payload.option;
          player.lockTimestamp = Date.now();

          broadcastToRoom(ws.roomId, 'answer_locked', {
            playerId: player.id,
            playerName: player.name,
            room: room.state
          });

          // Check if all active players locked their answers
          const activePlayers = room.state.players.filter(p => !p.isEliminated && !p.hasQuit);
          const allLocked = activePlayers.every(p => p.lockedAnswer !== null);

          if (allLocked) {
            room.state.phase = 'locked';
            broadcastToRoom(ws.roomId, 'all_locked', { room: room.state });
            setTimeout(() => {
              evaluateAnswers(ws.roomId!);
            }, 1800);
          }
          break;
        }

        case 'use_lifeline': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          const room = rooms.get(ws.roomId)!;
          if (room.state.phase !== 'question') return;

          const player = room.state.players.find(p => p.id === ws.playerId);
          if (!player || player.isEliminated || player.hasQuit) return;

          const lifeline = payload.lifeline as keyof typeof player.lifelines;
          if (!player.lifelines[lifeline]) {
            ws.send(JSON.stringify({ type: 'error', message: 'Lifeline already consumed!' }));
            return;
          }

          player.lifelines[lifeline] = false;
          const currentQ = room.state.currentQuestion;
          const correct = currentQ.correctAnswer;

          if (lifeline === 'fiftyFifty') {
            const wrongOptions = (['A', 'B', 'C', 'D'] as ('A' | 'B' | 'C' | 'D')[]).filter(o => o !== correct);
            // Randomly pick 2 wrong options to eliminate
            const shuffled = wrongOptions.sort(() => 0.5 - Math.random());
            room.state.eliminatedOptions = [shuffled[0], shuffled[1]];
            room.state.lastActionMessage = `${player.name} used 50:50! Two incorrect options removed.`;
          } else if (lifeline === 'audiencePoll') {
            // Realistic audience poll: correct answer gets highest probability (55-82%)
            const correctWeight = Math.floor(Math.random() * 25) + 60; // 60% - 84%
            let remaining = 100 - correctWeight;
            const otherOptions = (['A', 'B', 'C', 'D'] as ('A' | 'B' | 'C' | 'D')[]).filter(o => o !== correct);
            const w1 = Math.floor(Math.random() * (remaining - 4)) + 2;
            remaining -= w1;
            const w2 = Math.floor(Math.random() * (remaining - 2)) + 1;
            const w3 = remaining - w2;

            const poll: AudiencePollResult = {
              A: 0, B: 0, C: 0, D: 0
            };
            poll[correct] = correctWeight;
            poll[otherOptions[0]] = w1;
            poll[otherOptions[1]] = w2;
            poll[otherOptions[2]] = w3;

            room.state.audiencePoll = poll;
            room.state.lastActionMessage = `${player.name} invoked the Audience Poll!`;
          } else if (lifeline === 'phoneAFriend') {
            const friendNames = [
              { name: 'Dr. Anand Sharma', title: 'Trivia Master & Professor' },
              { name: 'Priya Iyer', title: 'Civil Services Aspirant' },
              { name: 'Vikramaditya Roy', title: 'Historian & Quizzer' }
            ];
            const expert = friendNames[Math.floor(Math.random() * friendNames.length)];
            const isConfident = Math.random() > 0.15; // 85% chance expert picks right
            const wrongOptions = (['A', 'B', 'C', 'D'] as const).filter(o => o !== correct);
            const recommended: 'A' | 'B' | 'C' | 'D' = isConfident ? correct : (wrongOptions[0] || 'A');
            const confidence = isConfident ? Math.floor(Math.random() * 15) + 85 : Math.floor(Math.random() * 30) + 40;

            const advice: ExpertAdvice = {
              expertName: expert.name,
              expertTitle: expert.title,
              recommendedOption: recommended,
              confidence,
              speech: `Hello! I have studied this extensively. According to my knowledge, option ${recommended}: "${currentQ.options[recommended]}" is definitely the right answer. Lock it with full confidence!`
            };
            room.state.expertAdvice = advice;
            room.state.lastActionMessage = `${player.name} is consulting Expert Friend: ${expert.name}`;
          } else if (lifeline === 'flipQuestion') {
            const replacement = FLIP_REPLACEMENT_QUESTIONS[currentQ.level];
            if (replacement) {
              room.state.currentQuestion = replacement;
              room.state.flippedQuestion = true;
              room.state.eliminatedOptions = [];
              room.state.audiencePoll = null;
              room.state.expertAdvice = null;
              room.state.lastActionMessage = `${player.name} flipped the question! A brand new Question is loaded.`;
            }
          }

          broadcastToRoom(ws.roomId, 'lifeline_used', {
            playerId: player.id,
            lifeline,
            room: room.state
          });
          break;
        }

        case 'quit_game': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          const room = rooms.get(ws.roomId)!;
          const player = room.state.players.find(p => p.id === ws.playerId);
          if (!player) return;

          player.hasQuit = true;
          // Player secures current prize
          const currentPrize = room.state.currentQuestionIndex > 0 
            ? PRIMARY_QUESTIONS[room.state.currentQuestionIndex - 1].prize 
            : 0;
          const formatted = room.state.currentQuestionIndex > 0 
            ? PRIMARY_QUESTIONS[room.state.currentQuestionIndex - 1].formattedPrize 
            : '₹0';
          
          player.prizeMoney = currentPrize;
          player.formattedPrize = formatted;

          broadcastToRoom(ws.roomId, 'player_quit', {
            playerId: player.id,
            playerName: player.name,
            prize: formatted,
            room: room.state
          });

          // Check if all players quit or eliminated
          const active = room.state.players.filter(p => !p.isEliminated && !p.hasQuit);
          if (active.length === 0) {
            finishGame(ws.roomId, `${player.name} decided to walk away with ${formatted}!`);
          }
          break;
        }

        case 'super_sandook_complete': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          const room = rooms.get(ws.roomId)!;
          const player = room.state.players.find(p => p.id === ws.playerId);
          if (player) {
            const { bankedPoints = 0, revivedLifeline } = payload || {};
            player.superSandookPoints = (player.superSandookPoints || 0) + bankedPoints;
            player.prizePoints = (player.prizePoints || player.prizeMoney) + bankedPoints;
            player.formattedPoints = `${player.prizePoints.toLocaleString('en-IN')} PTS`;
            if (revivedLifeline && player.lifelines[revivedLifeline as keyof typeof player.lifelines] !== undefined) {
              player.lifelines[revivedLifeline as keyof typeof player.lifelines] = true;
            }
          }
          room.state.superSandookDone = true;
          broadcastToRoom(ws.roomId, 'super_sandook_synced', { 
            room: room.state,
            message: `${player?.name || 'Player'} banked ₹${(payload?.bankedPoints || 0).toLocaleString('en-IN')} in Super Sandook!`
          });
          break;
        }

        case 'send_reaction': {
          if (!ws.roomId) return;
          broadcastToRoom(ws.roomId, 'player_reaction', {
            playerId: ws.playerId,
            reaction: payload.reaction
          });
          break;
        }

        case 'restart_game': {
          if (!ws.roomId || !rooms.has(ws.roomId)) return;
          stopRoomTimers(ws.roomId);
          const room = rooms.get(ws.roomId)!;

          room.state.phase = 'countdown';
          room.state.currentQuestionIndex = 0;
          room.state.currentQuestion = PRIMARY_QUESTIONS[0];
          room.state.eliminatedOptions = [];
          room.state.audiencePoll = null;
          room.state.expertAdvice = null;
          room.state.flippedQuestion = false;
          room.state.winnerId = null;

          room.state.players.forEach(p => {
            p.prizeMoney = 0;
            p.formattedPrize = '₹0';
            p.currentQuestionIndex = 0;
            p.lockedAnswer = null;
            p.isAnswerCorrect = null;
            p.isEliminated = false;
            p.hasQuit = false;
            p.lifelines = {
              fiftyFifty: false,
              audiencePoll: true,
              phoneAFriend: true,
              flipQuestion: false,
              audienceBoard: true,
              sanketSuchak: true,
              mahaFlip: false
            };
          });

          broadcastToRoom(ws.roomId, 'countdown_started', { room: room.state });

          setTimeout(() => {
            const currentRoom = rooms.get(ws.roomId!);
            if (!currentRoom) return;
            currentRoom.state.phase = 'question';
            currentRoom.state.maxTimer = getTimerForLevel(1);
            currentRoom.state.timer = currentRoom.state.maxTimer;
            broadcastToRoom(ws.roomId!, 'game_started', { room: currentRoom.state });
            startQuestionTimer(ws.roomId!);
          }, 3000);
          break;
        }
      }
    } catch (err) {
      console.error('WebSocket message parsing error:', err);
    }
  });

  ws.on('close', () => {
    if (ws.roomId && rooms.has(ws.roomId)) {
      const room = rooms.get(ws.roomId)!;
      const player = room.state.players.find(p => p.id === ws.playerId);
      if (player) {
        player.connected = false;
      }
      broadcastToRoom(ws.roomId, 'room_updated', {
        room: room.state,
        message: `${player?.name || 'A player'} disconnected.`
      });
    }
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`KBC Game Show server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
