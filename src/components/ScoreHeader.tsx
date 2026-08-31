import React from 'react';
import { Volume2, VolumeX, Heart, Trophy, Sparkles, Pause, Play, RotateCcw } from 'lucide-react';
import { getLevelName } from '../utils/gameConstants';

interface ScoreHeaderProps {
  score: number;
  highScore: number;
  hp: number;
  maxHp: number;
  level: number;
  isSoundOn: boolean;
  onToggleSound: () => void;
  gameStatus: 'idle' | 'playing' | 'paused' | 'gameover';
  onTogglePause: () => void;
  onRestart: () => void;
}

export const ScoreHeader: React.FC<ScoreHeaderProps> = ({
  score,
  highScore,
  hp,
  maxHp,
  level,
  isSoundOn,
  onToggleSound,
  gameStatus,
  onTogglePause,
  onRestart,
}) => {
  return (
    <header className="w-full max-w-[460px] mx-auto mb-3 flex flex-col gap-2">
      {/* Title Banner */}
      <div className="flex items-center justify-between bg-zinc-900/90 border-2 border-orange-500/80 rounded-lg px-3 py-2 shadow-[0_0_15px_rgba(234,88,12,0.2)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white font-bold text-sm shadow-inner border border-orange-300">
            ⚙️
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-orange-400 leading-tight tracking-wide font-pixel flex items-center gap-1.5">
              <span>เอาชีวิตรอดใน มจพ.</span>
            </h1>
            <p className="text-[11px] text-zinc-400 font-mono">
              KMUTNB GRADE CATCHER • {getLevelName(level)}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            id="btn-sound-toggle"
            type="button"
            onClick={onToggleSound}
            title={isSoundOn ? 'ปิดเสียง' : 'เปิดเสียง'}
            className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-300 hover:text-orange-400 transition-colors border border-zinc-700 cursor-pointer"
          >
            {isSoundOn ? <Volume2 className="w-4 h-4 text-orange-400" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
          </button>

          {gameStatus === 'playing' && (
            <button
              id="btn-pause-toggle"
              type="button"
              onClick={onTogglePause}
              title="พักเกม"
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-300 hover:text-orange-400 transition-colors border border-zinc-700 cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
          )}

          {gameStatus === 'paused' && (
            <button
              id="btn-resume-toggle"
              type="button"
              onClick={onTogglePause}
              title="เล่นต่อ"
              className="p-1.5 rounded bg-amber-600 hover:bg-amber-500 active:scale-95 text-white transition-colors border border-amber-400 cursor-pointer animate-pulse"
            >
              <Play className="w-4 h-4" />
            </button>
          )}

          <button
            id="btn-quick-restart"
            type="button"
            onClick={onRestart}
            title="เริ่มเกมใหม่"
            className="p-1.5 rounded bg-zinc-800 hover:bg-orange-950/60 active:scale-95 text-zinc-400 hover:text-orange-400 transition-colors border border-zinc-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Score & Status Bar */}
      <div className="grid grid-cols-3 gap-2 bg-zinc-900 border border-orange-500/40 rounded-lg p-2 text-center">
        {/* Current Score */}
        <div className="flex flex-col items-center justify-center bg-zinc-950/80 rounded p-1.5 border border-zinc-800">
          <span className="text-[10px] text-zinc-400 font-pixel uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-orange-400" /> คะแนน
          </span>
          <span className="text-xl sm:text-2xl font-bold font-vt text-orange-400 tracking-wider">
            {score.toString().padStart(5, '0')}
          </span>
        </div>

        {/* High Score */}
        <div className="flex flex-col items-center justify-center bg-zinc-950/80 rounded p-1.5 border border-zinc-800">
          <span className="text-[10px] text-zinc-400 font-pixel uppercase tracking-wider flex items-center gap-1">
            <Trophy className="w-3 h-3 text-amber-400" /> สูงสุด
          </span>
          <span className="text-xl sm:text-2xl font-bold font-vt text-amber-300 tracking-wider">
            {highScore.toString().padStart(5, '0')}
          </span>
        </div>

        {/* HP Hearts */}
        <div className="flex flex-col items-center justify-center bg-zinc-950/80 rounded p-1.5 border border-zinc-800">
          <span className="text-[10px] text-zinc-400 font-pixel uppercase tracking-wider">
            พลังชีวิต (HP)
          </span>
          <div className="flex items-center justify-center gap-1 mt-1">
            {Array.from({ length: maxHp }).map((_, idx) => {
              const isAlive = idx < hp;
              return (
                <Heart
                  key={idx}
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isAlive
                      ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.7)] scale-100'
                      : 'text-zinc-700 fill-zinc-800 scale-90 opacity-40'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
