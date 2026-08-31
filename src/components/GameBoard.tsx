import React from 'react';
import { FallingItem, GradeType } from '../types';
import { GRID_SIZE, GRADE_CONFIGS } from '../utils/gameConstants';

interface GameBoardProps {
  playerX: number;
  fallingItems: FallingItem[];
  playerFacing: 'left' | 'right';
  isDamaged: boolean;
  floatingTexts: { id: number; x: number; y: number; text: string; color: string }[];
}

export const GameBoard: React.FC<GameBoardProps> = ({
  playerX,
  fallingItems,
  playerFacing,
  isDamaged,
  floatingTexts,
}) => {
  return (
    <div
      id="kmutnb-game-board"
      className="relative w-full max-w-[460px] aspect-square mx-auto bg-zinc-950 border-4 border-orange-600 rounded-xl overflow-hidden shadow-[0_0_25px_rgba(234,88,12,0.3)] select-none"
    >
      {/* Retro Grid Background */}
      <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-20">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-orange-500/20" />
        ))}
      </div>

      {/* Retro scanline overlay */}
      <div className="absolute inset-0 retro-scanlines pointer-events-none z-20" />

      {/* Floating Floating text effects (e.g. +100, -1 HP) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {floatingTexts.map((item) => (
          <div
            key={item.id}
            className="absolute font-pixel text-xs md:text-sm font-bold animate-bounce transition-all duration-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            style={{
              left: `${(item.x / GRID_SIZE) * 100}%`,
              top: `${(item.y / GRID_SIZE) * 100}%`,
              color: item.color,
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Falling Grades */}
      {fallingItems.map((item) => {
        const config = GRADE_CONFIGS[item.grade];
        const leftPercent = (item.x / GRID_SIZE) * 100;
        const topPercent = (item.y / GRID_SIZE) * 100;

        return (
          <div
            key={item.id}
            className="absolute z-10 transition-all duration-75 ease-linear flex items-center justify-center"
            style={{
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
            }}
          >
            <div
              className={`w-[90%] h-[90%] rounded-md flex flex-col items-center justify-center font-pixel font-bold shadow-md border ${
                item.grade === 'F'
                  ? 'bg-rose-600 border-red-300 text-white animate-pulse shadow-red-500/50'
                  : item.grade === 'A'
                  ? 'bg-emerald-500 border-emerald-200 text-zinc-950 shadow-emerald-400/50'
                  : item.grade === 'B'
                  ? 'bg-cyan-500 border-cyan-200 text-zinc-950 shadow-cyan-400/50'
                  : item.grade === 'C'
                  ? 'bg-amber-400 border-amber-100 text-zinc-950 shadow-amber-400/50'
                  : 'bg-orange-500 border-orange-200 text-zinc-950 shadow-orange-400/50'
              }`}
              style={{ fontSize: 'clamp(8px, 2.5vw, 13px)' }}
            >
              <span>{item.grade}</span>
            </div>
          </div>
        );
      })}

      {/* Student Player Character with Wide Grade Catcher Tray at Bottom (Row 19) */}
      <div
        id="player-student-character"
        className={`absolute bottom-0 z-20 transition-all duration-75 flex flex-col items-center justify-end ${
          isDamaged ? 'animate-bounce brightness-150' : ''
        }`}
        style={{
          left: `${(playerX / GRID_SIZE) * 100}%`,
          width: `${100 / GRID_SIZE}%`,
          height: `${100 / GRID_SIZE}%`,
        }}
      >
        {/* Wide Engineering Grade-Catcher Tray (ถาดรับเกรด มจพ. กว้าง 3 ช่อง เพื่อให้รับเกรดได้ง่ายขึ้น) */}
        <div
          id="student-grade-catcher-tray"
          className="absolute -top-2.5 z-30 pointer-events-none flex flex-col items-center"
          style={{
            width: '280%',
            left: '-90%',
          }}
        >
          {/* Main Metallic/Orange Tray Bar with handles */}
          <div className="w-full flex items-center justify-between px-0.5">
            {/* Left Handle Gripper */}
            <div className="w-1.5 h-2 bg-zinc-900 border border-orange-400 rounded-l-xs shadow-xs" />

            {/* Tray Surface / Catcher Plate */}
            <div
              className={`flex-1 h-2.5 mx-0.5 rounded-sm flex items-center justify-around border shadow-md transition-all ${
                isDamaged
                  ? 'bg-red-600 border-red-300 shadow-red-500/80'
                  : 'bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 border-amber-200 shadow-[0_0_8px_rgba(245,158,11,0.7)]'
              }`}
            >
              {/* Left catcher notch */}
              <div className="w-1 h-1 bg-zinc-950/70 rounded-full" />
              {/* Center Gear / Logo icon on Tray */}
              <div className="w-2.5 h-1.5 bg-zinc-950/90 rounded-[2px] flex items-center justify-center">
                <span className="text-[6px] text-orange-300 font-bold leading-none">⚙️</span>
              </div>
              {/* Right catcher notch */}
              <div className="w-1 h-1 bg-zinc-950/70 rounded-full" />
            </div>

            {/* Right Handle Gripper */}
            <div className="w-1.5 h-2 bg-zinc-900 border border-orange-400 rounded-r-xs shadow-xs" />
          </div>

          {/* Under-tray Support Arms linking to student body */}
          <div className="w-8 flex justify-between px-1.5 -mt-0.5">
            <div className="w-0.5 h-1.5 bg-amber-300 rounded-b" />
            <div className="w-0.5 h-1.5 bg-amber-300 rounded-b" />
          </div>
        </div>

        {/* Student Body / Head */}
        <div
          className={`w-[90%] h-[85%] rounded-md flex flex-col items-center justify-center relative shadow-lg ${
            isDamaged
              ? 'bg-red-600 border-2 border-white'
              : 'bg-gradient-to-b from-orange-500 to-amber-600 border-2 border-orange-300 shadow-orange-500/60'
          }`}
        >
          {/* Student Face / Hat */}
          <div className="flex flex-col items-center justify-center leading-none">
            {isDamaged ? (
              <span className="text-[11px] leading-none" role="img" aria-label="hurt">
                😵
              </span>
            ) : (
              <>
                <span className="text-[10px] leading-none text-white font-bold" title="KMUTNB Student">
                  {playerFacing === 'left' ? '👷‍♂️' : '👷‍♀️'}
                </span>
                <div className="w-2.5 h-1 bg-zinc-900 rounded-xs mt-0.5" />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Danger Baseline */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600/50 z-0" />
    </div>
  );
};
