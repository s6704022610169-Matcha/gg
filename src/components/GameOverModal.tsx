import React from 'react';
import { GameStats } from '../types';
import { calculateRank, getLevelName } from '../utils/gameConstants';
import { RotateCcw, Trophy, Skull, Star, Award, Sparkles } from 'lucide-react';

interface GameOverModalProps {
  stats: GameStats;
  isNewHighScore: boolean;
  onRestart: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  stats,
  isNewHighScore,
  onRestart,
}) => {
  const rank = calculateRank(stats.score);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-[420px] bg-zinc-950 border-4 border-orange-500 rounded-2xl p-5 shadow-[0_0_40px_rgba(234,88,12,0.6)] text-center relative overflow-hidden">
        {/* Retro scanline in modal */}
        <div className="absolute inset-0 retro-scanlines pointer-events-none opacity-40" />

        {/* Top Header */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-950/80 border border-red-500 rounded-full text-red-400 font-pixel text-[10px] mb-2 shadow">
            <Skull className="w-3.5 h-3.5" /> หมดพลังชีวิต (HP 0)
          </div>

          <h2 className="text-2xl sm:text-3xl font-pixel font-bold text-red-500 tracking-wider mb-1 drop-shadow-[0_2px_8px_rgba(239,68,68,0.6)]">
            GAME OVER
          </h2>

          <p className="text-xs font-mono text-zinc-400 mb-3">
            {getLevelName(stats.level)}
          </p>

          {/* New High Score Callout */}
          {isNewHighScore && (
            <div className="mb-3 py-1.5 px-3 bg-amber-500/20 border border-amber-400 rounded-lg text-amber-300 font-pixel text-xs flex items-center justify-center gap-1.5 animate-pulse">
              <Sparkles className="w-4 h-4 text-amber-400" /> สถิติคะแนนสูงสุดใหม่!
            </div>
          )}

          {/* Rank & GPA Assessment */}
          <div className="bg-zinc-900/90 border-2 border-orange-500/40 rounded-xl p-3 mb-4 shadow-inner">
            <div className="text-2xl mb-1">{rank.badge}</div>
            <div className={`font-pixel text-sm font-bold ${rank.color} mb-0.5`}>
              {rank.title}
            </div>
            <div className="text-xs text-zinc-400 font-mono">
              เกรดเฉลี่ยจำลองสะสม: <span className="text-orange-400 font-bold font-vt text-lg">{rank.gpa}</span>
            </div>
          </div>

          {/* Score Display */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2">
              <span className="text-[10px] text-zinc-400 font-pixel block mb-0.5">คะแนนรอบนี้</span>
              <span className="text-2xl font-vt font-bold text-orange-400">{stats.score}</span>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2">
              <span className="text-[10px] text-zinc-400 font-pixel block mb-0.5 flex items-center justify-center gap-1">
                <Trophy className="w-3 h-3 text-amber-400" /> คะแนนสูงสุด
              </span>
              <span className="text-2xl font-vt font-bold text-amber-300">{stats.highScore}</span>
            </div>
          </div>

          {/* Grades Breakdown */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-2.5 mb-5 text-xs font-mono">
            <div className="text-zinc-400 text-[10px] uppercase font-pixel mb-1.5 text-left border-b border-zinc-800 pb-1">
              📊 สรุปเกรดที่เก็บได้:
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              <div className="bg-emerald-950/40 border border-emerald-500/40 rounded p-1">
                <span className="font-pixel text-emerald-400 text-[11px] block">A x{stats.collectedA}</span>
                <span className="text-[9px] text-emerald-300">+{stats.collectedA * 100}</span>
              </div>
              <div className="bg-cyan-950/40 border border-cyan-500/40 rounded p-1">
                <span className="font-pixel text-cyan-400 text-[11px] block">B x{stats.collectedB}</span>
                <span className="text-[9px] text-cyan-300">+{stats.collectedB * 50}</span>
              </div>
              <div className="bg-amber-950/40 border border-amber-500/40 rounded p-1">
                <span className="font-pixel text-amber-400 text-[11px] block">C x{stats.collectedC}</span>
                <span className="text-[9px] text-amber-300">+{stats.collectedC * 25}</span>
              </div>
              <div className="bg-orange-950/40 border border-orange-500/40 rounded p-1">
                <span className="font-pixel text-orange-400 text-[11px] block">D x{stats.collectedD}</span>
                <span className="text-[9px] text-orange-300">+{stats.collectedD * 10}</span>
              </div>
            </div>
          </div>

          {/* Restart Button */}
          <button
            id="btn-modal-restart"
            type="button"
            onClick={onRestart}
            autoFocus
            className="w-full py-3.5 px-6 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 active:from-orange-700 active:to-amber-600 text-white font-pixel text-sm rounded-xl border-2 border-orange-300 shadow-[0_4px_0_#9a3412] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer font-bold"
          >
            <RotateCcw className="w-5 h-5 animate-spin-slow" />
            <span>เริ่มใหม่ (Restart)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
