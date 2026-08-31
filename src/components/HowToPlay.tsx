import React from 'react';
import { GRADE_CONFIGS } from '../utils/gameConstants';
import { ShieldAlert, Keyboard, Smartphone, Award, Flame } from 'lucide-react';

export const HowToPlay: React.FC = () => {
  return (
    <section className="w-full max-w-[460px] mx-auto mt-4 bg-zinc-900/90 border border-orange-500/50 rounded-xl p-3 text-xs text-zinc-300 font-mono shadow-md">
      <div className="flex items-center justify-between border-b border-orange-500/30 pb-2 mb-2.5">
        <span className="font-pixel text-orange-400 text-[11px] flex items-center gap-1.5">
          📖 วิธีเล่น & กติกาการเอาชีวิตรอด
        </span>
        <span className="text-[10px] text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
          มจพ. KMUTNB
        </span>
      </div>

      {/* Control Instruction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="flex items-start gap-2 bg-zinc-950/70 p-2 rounded border border-zinc-800">
          <Keyboard className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
          <div className="leading-tight">
            <div className="font-bold text-zinc-100 mb-0.5">คีย์บอร์ด PC:</div>
            <p className="text-[11px] text-zinc-400">
              กด <span className="text-orange-400 font-bold">A</span> หรือ <span className="text-orange-400 font-bold">◄</span> วิ่งซ้าย
              <br />
              กด <span className="text-orange-400 font-bold">D</span> หรือ <span className="text-orange-400 font-bold">►</span> วิ่งขวา
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 bg-zinc-950/70 p-2 rounded border border-zinc-800">
          <Smartphone className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
          <div className="leading-tight">
            <div className="font-bold text-zinc-100 mb-0.5">มือถือ / แท็บเล็ต:</div>
            <p className="text-[11px] text-zinc-400">
              แตะหรือกดปุ่มลูกศร <span className="text-orange-400 font-bold">[ซ้าย]</span> และ <span className="text-orange-400 font-bold">[ขวา]</span> บนหน้าจอ
            </p>
          </div>
        </div>
      </div>

      {/* Grade Scoring Table */}
      <div className="mb-2.5">
        <div className="text-[11px] font-bold text-zinc-200 mb-1.5 flex items-center gap-1">
          <Award className="w-3.5 h-3.5 text-amber-400" /> ตารางคะแนนเกรด:
        </div>
        <div className="grid grid-cols-5 gap-1 text-center">
          <div className="bg-emerald-950/60 border border-emerald-500/60 rounded p-1">
            <span className="font-pixel text-emerald-400 font-bold text-xs block">A</span>
            <span className="text-[10px] text-emerald-300 font-bold">+100</span>
          </div>
          <div className="bg-cyan-950/60 border border-cyan-500/60 rounded p-1">
            <span className="font-pixel text-cyan-400 font-bold text-xs block">B</span>
            <span className="text-[10px] text-cyan-300 font-bold">+50</span>
          </div>
          <div className="bg-amber-950/60 border border-amber-500/60 rounded p-1">
            <span className="font-pixel text-amber-400 font-bold text-xs block">C</span>
            <span className="text-[10px] text-amber-300 font-bold">+25</span>
          </div>
          <div className="bg-orange-950/60 border border-orange-500/60 rounded p-1">
            <span className="font-pixel text-orange-400 font-bold text-xs block">D</span>
            <span className="text-[10px] text-orange-300 font-bold">+10</span>
          </div>
          <div className="bg-rose-950/80 border border-red-500/80 rounded p-1">
            <span className="font-pixel text-red-400 font-bold text-xs block">F</span>
            <span className="text-[10px] text-red-300 font-bold">-1 HP 💔</span>
          </div>
        </div>
      </div>

      {/* Rules Notice */}
      <div className="bg-orange-950/40 border border-orange-500/30 rounded p-2 text-[11px] flex items-start gap-1.5 text-orange-200">
        <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-orange-300">ถาดรับเกรด มจพ. & กฎเอาชีวิตรอด:</span> ตัวละครถือถาดรับเกรดแบบกว้าง (ครอบคลุม 3 ช่อง ซ้าย-กลาง-ขวา) ช่วยให้วิ่งเก็บเกรด A, B, C, D ได้ง่ายขึ้น! ตัวละครมี HP เริ่มต้น 3 แต้ม หลบเกรด F ให้พ้นเพื่อไม่ให้เสีย HP หาก HP หมดเกมจะจบลงทันที!
        </div>
      </div>
    </section>
  );
};
