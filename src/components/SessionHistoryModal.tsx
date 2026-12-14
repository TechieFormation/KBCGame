import React from 'react';
import { SessionHistoryEntry } from '../types';
import { History, Trophy, Award, Clock, ArrowRight, Trash2, X, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

interface SessionHistoryModalProps {
  sessions: SessionHistoryEntry[];
  onClose: () => void;
  onViewCheque: (session: SessionHistoryEntry) => void;
  onClearHistory: () => void;
}

export const SessionHistoryModal: React.FC<SessionHistoryModalProps> = ({
  sessions,
  onClose,
  onViewCheque,
  onClearHistory
}) => {
  const totalWinnings = sessions.reduce((acc, s) => acc + (s.prizeMoney || 0), 0);
  const totalPoints = sessions.reduce((acc, s) => acc + (s.prizePoints || s.prizeMoney || 0), 0);
  const highestPrize = sessions.reduce((max, s) => Math.max(max, s.prizeMoney || 0), 0);

  return (
    <div
      id="kbc-session-history-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border-2 border-amber-500/50 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-500/30 bg-slate-950/80">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-lg sm:text-xl font-bold text-amber-300">
                Session History & Game Logs
              </h2>
              <p className="text-xs text-slate-400">
                Review your hotseat journey, winnings, and certificates
              </p>
            </div>
          </div>

          <button
            id="close-history-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Career Summary Stats Bar */}
        <div className="grid grid-cols-3 gap-2 px-4 sm:px-6 py-3 bg-gradient-to-r from-slate-950 via-amber-950/30 to-slate-950 border-b border-amber-500/20 text-center">
          <div>
            <span className="block text-[11px] text-slate-400 font-rajdhani uppercase">Total Games</span>
            <span className="font-mono font-bold text-base sm:text-lg text-amber-400">
              {sessions.length}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-400 font-rajdhani uppercase">Career Winnings</span>
            <span className="font-rajdhani font-bold text-base sm:text-lg text-emerald-400">
              ₹{totalWinnings.toLocaleString('en-IN')}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-400 font-rajdhani uppercase">Highest Single Game</span>
            <span className="font-rajdhani font-bold text-base sm:text-lg text-yellow-400">
              ₹{highestPrize.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Scrollable Sessions List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {sessions.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-3 text-slate-500">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-slate-300">
                No Game Sessions Logged Yet
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                Play your first round on the Hotseat to record your official game history and unlock signed ceremonial cheques from Amitabh Bachchan!
              </p>
            </div>
          ) : (
            sessions.map((session, idx) => {
              const isWin = session.status === 'crorepati';
              const isQuit = session.status === 'walked_away';

              return (
                <div
                  key={session.id}
                  id={`session-item-${session.id}`}
                  className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30 hover:border-amber-500/60 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xl flex-shrink-0">
                      {session.playerAvatar || '👑'}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-slate-100">
                          {session.playerName}
                        </span>
                        <span className="text-xs text-slate-400">
                          • Game #{sessions.length - idx}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            isWin
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : isQuit
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {isWin ? 'Crorepati Winner' : isQuit ? 'Walked Away' : 'Eliminated'}
                        </span>
                      </div>

                      <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>{session.formattedDate}</span>
                        </span>
                        <span>•</span>
                        <span>Reached Level {session.levelReached} of 16</span>
                        <span>•</span>
                        <span className="capitalize">{session.mode.replace('_', ' ')}</span>
                      </div>

                      {/* Lifelines summary */}
                      {session.lifelinesUsed && session.lifelinesUsed.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          <span className="text-[10px] text-slate-500 mr-1">Lifelines used:</span>
                          {session.lifelinesUsed.map((ll) => (
                            <span
                              key={ll}
                              className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-amber-300 border border-slate-700"
                            >
                              {ll}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Prize & Action */}
                  <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800">
                    <div>
                      <div className="text-base sm:text-lg font-bold font-rajdhani text-amber-400 text-right">
                        {session.formattedPrize}
                      </div>
                      <div className="text-[11px] text-slate-400 font-rajdhani text-right">
                        {session.formattedPoints || `${session.prizeMoney.toLocaleString('en-IN')} PTS`}
                      </div>
                    </div>

                    <button
                      id={`view-cheque-btn-${session.id}`}
                      onClick={() => onViewCheque(session)}
                      className="mt-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold font-rajdhani flex items-center space-x-1 transition-colors"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View Cheque</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3 border-t border-amber-500/30 bg-slate-950/80 flex items-center justify-between">
          {sessions.length > 0 ? (
            <button
              id="clear-all-sessions-btn"
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your game session history?')) {
                  onClearHistory();
                }
              }}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1 px-2 py-1 rounded hover:bg-rose-950/40 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          ) : (
            <div />
          )}

          <button
            id="close-history-footer-btn"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-90 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
