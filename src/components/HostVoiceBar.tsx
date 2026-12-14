import React, { useState, useEffect } from 'react';
import { amitabhHost } from '../utils/amitabhVoice';
import { Volume2, VolumeX, Mic, Sparkles } from 'lucide-react';

interface HostVoiceBarProps {
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const HostVoiceBar: React.FC<HostVoiceBarProps> = ({
  isMuted: propIsMuted,
  onToggleMute: propOnToggleMute
}) => {
  const [subtitle, setSubtitle] = useState<string | null>(() => amitabhHost.getCurrentSubtitle());
  const [localMuted, setLocalMuted] = useState(() => amitabhHost.getIsMuted());

  const effectiveMuted = propIsMuted !== undefined ? propIsMuted : localMuted;

  useEffect(() => {
    const unsubscribe = amitabhHost.subscribe((text) => {
      setSubtitle(text);
    });
    return unsubscribe;
  }, []);

  const toggleHostMute = () => {
    if (propOnToggleMute) {
      propOnToggleMute();
    } else {
      const next = !localMuted;
      setLocalMuted(next);
      amitabhHost.setMuted(next);
    }
  };

  if (!subtitle) {
    return (
      <div
        id="kbc-host-voice-bar-idle"
        className="w-full flex items-center justify-between px-3 py-1 rounded-xl bg-slate-950/70 border border-amber-500/20 text-[11px] text-slate-400"
      >
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-rajdhani font-bold text-amber-300">Host: Amitabh Bachchan</span>
          <span className="text-slate-500">• Standing by on Hotseat</span>
        </div>

        <button
          id="host-voice-mute-toggle"
          onClick={toggleHostMute}
          title={effectiveMuted ? 'Unmute Amitabh Bachchan Voice' : 'Mute Host Voice'}
          className="flex items-center space-x-1 text-[10px] text-slate-400 hover:text-amber-300 transition-colors"
        >
          {effectiveMuted ? (
            <>
              <VolumeX className="w-3 h-3 text-rose-400" />
              <span>Host Muted</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3 h-3 text-emerald-400" />
              <span>Host Audio ON</span>
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div
      id="kbc-host-voice-teleprompter"
      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border border-amber-500/50 shadow-lg shadow-amber-500/10 text-xs text-amber-100 transition-all duration-300"
    >
      <div className="flex items-center space-x-2.5 overflow-hidden">
        <div className="p-1 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 flex-shrink-0 animate-pulse">
          <Mic className="w-3.5 h-3.5" />
        </div>
        <div className="truncate">
          <span className="font-rajdhani font-extrabold text-amber-300 mr-2 uppercase tracking-wide">
            Amitabh Bachchan:
          </span>
          <span className="font-serif italic text-slate-100 tracking-wide">
            "{subtitle}"
          </span>
        </div>
      </div>

      <button
        id="host-voice-mute-toggle-active"
        onClick={toggleHostMute}
        title={effectiveMuted ? 'Unmute Amitabh Bachchan Voice' : 'Mute Host Voice'}
        className="flex-shrink-0 ml-2 p-1 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-400 hover:text-amber-300"
      >
        {effectiveMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
      </button>
    </div>
  );
};
