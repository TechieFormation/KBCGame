import React, { useState } from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Search, Medal, Flame, X, Sparkles, Zap, Award, ShieldCheck, Box } from 'lucide-react';

interface LeaderboardModalProps {
  entries: LeaderboardEntry[];
  onClose: () => void;
  currentUserName?: string;
  currentUserAvatar?: string;
  onUpdateProfile?: (name: string, avatar: string) => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  entries,
  onClose,
  currentUserName = 'Hotseat Star',
  currentUserAvatar = '👑',
  onUpdateProfile
}) => {
  const [filterMode, setFilterMode] = useState<'All' | 'Live 2-Player' | 'Solo Hotseat'>('All');
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempName, setTempName] = useState(currentUserName);
  const [tempAvatar, setTempAvatar] = useState(currentUserAvatar);

  // Determine user rank and entry
  const sortedAll = [...entries].sort((a, b) => b.prizeMoney - a.prizeMoney);
  const userEntryIndex = sortedAll.findIndex(
    (e) => e.playerName.toLowerCase() === currentUserName.toLowerCase()
  );
  const userRank = userEntryIndex >= 0 ? userEntryIndex + 1 : null;
  const userBestEntry = userEntryIndex >= 0 ? sortedAll[userEntryIndex] : null;

  const filtered = entries
    .filter((entry) => {
      if (filterMode !== 'All' && entry.mode !== filterMode) return false;
      if (selectedBadge) {
        if (!entry.achievements || !entry.achievements.includes(selectedBadge)) return false;
      }
      if (searchQuery.trim() && !entry.playerName.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => b.prizeMoney - a.prizeMoney);

  // Helper to render achievement pills
  const renderAchievementBadge = (badge: string) => {
    switch (badge) {
      case 'Fastest Finger':
        return (
          <span
            key={badge}
            title="Fastest Finger: Rapid locking speed under 10 seconds"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
          >
            <Zap className="w-2.5 h-2.5 text-cyan-400" />
            <span>Fastest Finger</span>
          </span>
        );
      case 'Perfect Game':
        return (
          <span
            key={badge}
            title="Perfect Game: 100% Accuracy clearing all 16 questions"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
          >
            <Award className="w-2.5 h-2.5 text-emerald-400" />
            <span>Perfect Game</span>
          </span>
        );
      case 'Crorepati':
        return (
          <span
            key={badge}
            title="Crorepati: Reached ₹1 Crore or ₹7 Crore"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/40"
          >
            <Sparkles className="w-2.5 h-2.5 text-yellow-400" />
            <span>Crorepati</span>
          </span>
        );
      case 'Maha Sawal Victor':
        return (
          <span
            key={badge}
            title="Maha Sawal Victor: Conquered the high-stakes Level 10 Maha Sawal"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40"
          >
            <Flame className="w-2.5 h-2.5 text-rose-400" />
            <span>Maha Sawal</span>
          </span>
        );
      case 'Super Sandook Master':
        return (
          <span
            key={badge}
            title="Super Sandook Master: Amassed 50,000+ points in rapid fire"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40"
          >
            <Box className="w-2.5 h-2.5 text-amber-400" />
            <span>Sandook Master</span>
          </span>
        );
      case 'Lifeline Maestro':
        return (
          <span
            key={badge}
            title="Lifeline Maestro: Navigated past Padav 2 preserving lifelines"
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40"
          >
            <ShieldCheck className="w-2.5 h-2.5 text-purple-400" />
            <span>Lifeline Maestro</span>
          </span>
        );
      default:
        return (
          <span
            key={badge}
            className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700"
          >
            <span>{badge}</span>
          </span>
        );
    }
  };

  return (
    <div
      id="leaderboard-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div
        id="leaderboard-modal"
        className="w-full max-w-3xl bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-5 sm:p-7 shadow-2xl relative max-h-[92vh] flex flex-col"
      >
        <button
          id="close-leaderboard-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-lg sm:text-xl font-bold text-amber-300">
              KBC Hall of Fame & Milestone Achievements
            </h3>
            <p className="text-xs text-slate-400">
              Honoring Crorepati champions, Fastest Finger speedsters, and Super Sandook masters
            </p>
          </div>
        </div>

        {/* Current Contestant Profile & Rank Card */}
        <div className="p-3 rounded-2xl bg-gradient-to-r from-slate-950 via-amber-950/40 to-slate-950 border border-amber-500/40 mb-3 shadow-md">
          {!isEditingProfile ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xl">
                  {currentUserAvatar}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-100">{currentUserName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-rajdhani font-bold">
                      YOU (CONTESTANT)
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 flex items-center space-x-2 mt-0.5">
                    <span>
                      Rank:{' '}
                      <strong className="text-amber-400 font-mono">
                        {userRank ? `#${userRank}` : 'Unranked (Play to rank!)'}
                      </strong>
                    </span>
                    <span>•</span>
                    <span>
                      Best Prize:{' '}
                      <strong className="text-emerald-400 font-rajdhani">
                        {userBestEntry ? userBestEntry.formattedPrize : '₹0'}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              <button
                id="edit-profile-btn"
                onClick={() => {
                  setTempName(currentUserName);
                  setTempAvatar(currentUserAvatar);
                  setIsEditingProfile(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-rajdhani font-bold transition-colors border border-slate-700"
              >
                Edit Name
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="Enter contestant name..."
                className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-amber-500/50 text-slate-100 text-xs focus:outline-none focus:border-amber-400"
              />
              <div className="flex items-center space-x-1">
                {['👑', '⚡', '🌟', '🎯', '🦁'].map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setTempAvatar(av)}
                    className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center ${
                      tempAvatar === av ? 'bg-amber-500 text-slate-950' : 'bg-slate-800'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onUpdateProfile && tempName.trim()) {
                      onUpdateProfile(tempName.trim(), tempAvatar);
                    }
                    setIsEditingProfile(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-2 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Milestone Achievements Incentive Bar */}
        <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/25 mb-3">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-rajdhani font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Milestone Badges (Tap to filter)</span>
            </span>
            {selectedBadge && (
              <button
                onClick={() => setSelectedBadge(null)}
                className="text-amber-400 hover:underline text-[10px]"
              >
                Clear Filter
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'Fastest Finger', icon: <Zap className="w-2.5 h-2.5" /> },
              { id: 'Perfect Game', icon: <Award className="w-2.5 h-2.5" /> },
              { id: 'Crorepati', icon: <Sparkles className="w-2.5 h-2.5" /> },
              { id: 'Maha Sawal Victor', icon: <Flame className="w-2.5 h-2.5" /> },
              { id: 'Super Sandook Master', icon: <Box className="w-2.5 h-2.5" /> }
            ].map((badge) => (
              <button
                key={badge.id}
                onClick={() => setSelectedBadge(selectedBadge === badge.id ? null : badge.id)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all flex items-center space-x-1 border ${
                  selectedBadge === badge.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {badge.icon}
                <span>{badge.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row gap-2.5 mb-3">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="search-leaderboard-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search contestant..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-center space-x-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            {(['All', 'Live 2-Player', 'Solo Hotseat'] as const).map((mode) => (
              <button
                key={mode}
                id={`filter-${mode.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setFilterMode(mode)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-rajdhani transition-all ${
                  filterMode === mode
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-grow overflow-y-auto space-y-2 pr-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No champions found matching criteria.
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const isTop3 = idx < 3;
              let medalColor = 'text-slate-500';
              if (idx === 0) medalColor = 'text-yellow-400';
              if (idx === 1) medalColor = 'text-slate-300';
              if (idx === 2) medalColor = 'text-amber-600';

              return (
                <div
                  key={entry.id}
                  id={`leaderboard-entry-${entry.id}`}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border transition-all gap-2 ${
                    idx === 0
                      ? 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-amber-500/50'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start sm:items-center space-x-3">
                    <div className="w-7 text-center font-rajdhani font-bold text-sm sm:text-base flex items-center justify-center pt-0.5 sm:pt-0">
                      {isTop3 ? (
                        <Medal className={`w-5 h-5 ${medalColor}`} />
                      ) : (
                        <span className="text-slate-500">#{idx + 1}</span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                        <span className="font-semibold text-slate-200 text-xs sm:text-sm">
                          {entry.playerName}
                        </span>
                        {/* Achievement badges */}
                        {entry.achievements && entry.achievements.map((badge) => renderAchievementBadge(badge))}
                      </div>

                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                        <span>{entry.mode}</span>
                        <span>•</span>
                        <span>Q{entry.questionsCleared}/16 cleared</span>
                        <span>•</span>
                        <span>{entry.formattedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left sm:text-right pl-10 sm:pl-0">
                    <div className="font-rajdhani font-bold text-sm sm:text-base text-amber-400 kbc-gold-glow flex sm:justify-end items-baseline space-x-1.5">
                      <span>{entry.formattedPrize}</span>
                      <span className="text-[11px] text-amber-300/80 font-medium">
                        ({entry.prizePoints ? `${entry.prizePoints.toLocaleString('en-IN')} PTS` : `${entry.prizeMoney.toLocaleString('en-IN')} PTS`})
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Accuracy: {entry.accuracy}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="pt-3 mt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Total champions recorded: {filtered.length}</span>
          <button
            id="close-leaderboard-footer-btn"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

