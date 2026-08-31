import React, { useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface MobileControlsProps {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  disabled?: boolean;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onMoveLeft,
  onMoveRight,
  disabled = false,
}) => {
  const leftIntervalRef = useRef<number | null>(null);
  const rightIntervalRef = useRef<number | null>(null);

  const startMovingLeft = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (disabled) return;
    onMoveLeft();
    if (leftIntervalRef.current) clearInterval(leftIntervalRef.current);
    leftIntervalRef.current = window.setInterval(() => {
      onMoveLeft();
    }, 90);
  };

  const stopMovingLeft = () => {
    if (leftIntervalRef.current) {
      clearInterval(leftIntervalRef.current);
      leftIntervalRef.current = null;
    }
  };

  const startMovingRight = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (disabled) return;
    onMoveRight();
    if (rightIntervalRef.current) clearInterval(rightIntervalRef.current);
    rightIntervalRef.current = window.setInterval(() => {
      onMoveRight();
    }, 90);
  };

  const stopMovingRight = () => {
    if (rightIntervalRef.current) {
      clearInterval(rightIntervalRef.current);
      rightIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (leftIntervalRef.current) clearInterval(leftIntervalRef.current);
      if (rightIntervalRef.current) clearInterval(rightIntervalRef.current);
    };
  }, []);

  return (
    <div className="w-full max-w-[460px] mx-auto mt-3 px-2">
      <div className="flex items-center justify-between gap-4">
        {/* Left Arrow Button */}
        <button
          id="btn-mobile-left"
          type="button"
          disabled={disabled}
          onMouseDown={startMovingLeft}
          onMouseUp={stopMovingLeft}
          onMouseLeave={stopMovingLeft}
          onTouchStart={startMovingLeft}
          onTouchEnd={stopMovingLeft}
          onTouchCancel={stopMovingLeft}
          className="flex-1 py-3.5 px-4 bg-gradient-to-b from-zinc-800 to-zinc-900 active:from-orange-700 active:to-orange-800 border-2 border-orange-500/70 active:border-orange-300 rounded-xl shadow-[0_4px_0_#7c2d12] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer select-none text-zinc-100 disabled:opacity-50"
        >
          <ArrowLeft className="w-6 h-6 text-orange-400" />
          <div className="flex flex-col items-start leading-tight">
            <span className="font-pixel text-xs text-orange-400">ซ้าย</span>
            <span className="font-mono text-[10px] text-zinc-400">[ A / ◄ ]</span>
          </div>
        </button>

        {/* Right Arrow Button */}
        <button
          id="btn-mobile-right"
          type="button"
          disabled={disabled}
          onMouseDown={startMovingRight}
          onMouseUp={stopMovingRight}
          onMouseLeave={stopMovingRight}
          onTouchStart={startMovingRight}
          onTouchEnd={stopMovingRight}
          onTouchCancel={stopMovingRight}
          className="flex-1 py-3.5 px-4 bg-gradient-to-b from-zinc-800 to-zinc-900 active:from-orange-700 active:to-orange-800 border-2 border-orange-500/70 active:border-orange-300 rounded-xl shadow-[0_4px_0_#7c2d12] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer select-none text-zinc-100 disabled:opacity-50"
        >
          <div className="flex flex-col items-end leading-tight">
            <span className="font-pixel text-xs text-orange-400">ขวา</span>
            <span className="font-mono text-[10px] text-zinc-400">[ D / ► ]</span>
          </div>
          <ArrowRight className="w-6 h-6 text-orange-400" />
        </button>
      </div>
    </div>
  );
};
