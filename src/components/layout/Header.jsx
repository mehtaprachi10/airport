import React, { useEffect } from 'react';
import { Play, Pause, FastForward, Activity, ShieldAlert, Plane } from 'lucide-react';
import { useSimulationStore } from '../../store/useSimulationStore';

export const Header = () => {
  const { currentTime, isPlaying, speedMultiplier, togglePlay, setSpeed, advanceTime } =
    useSimulationStore();

  // Clock tick timer logic
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        advanceTime(1 * speedMultiplier);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speedMultiplier, advanceTime]);

  return (
    <header className="bg-slate-950 border-b border-slate-800 px-6 py-3 flex items-center justify-between text-slate-100">
      {/* Title & Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 font-black text-lg tracking-wider text-sky-400">
          <Plane className="w-6 h-6 text-sky-400 animate-pulse" />
          AOCC COMMAND
        </div>
        <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-md text-xs font-mono">
          <Activity className="w-3.5 h-3.5" /> SYSTEM NORMAL
        </span>
      </div>

      {/* Live Simulation Controls */}
      <div className="flex items-center gap-6 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">SIMULATION TIME:</span>
          <span className="font-mono text-amber-400 font-bold text-lg">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>

        {/* Play / Speed controls */}
        <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
          <button
            onClick={togglePlay}
            className="p-1.5 hover:bg-slate-800 rounded-md text-slate-300 transition"
            title={isPlaying ? 'Pause Simulation' : 'Resume Simulation'}
          >
            {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>

          {[1, 5, 60].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-0.5 text-xs font-mono rounded ${
                speedMultiplier === s
                  ? 'bg-sky-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};