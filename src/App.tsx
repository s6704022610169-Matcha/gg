import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FallingItem, GameStats, GameStatus, GradeType } from './types';
import {
  GRID_SIZE,
  MAX_HP,
  GRADE_CONFIGS,
  getRandomGrade,
} from './utils/gameConstants';
import {
  playCollectGradeSound,
  playCollectHighGradeSound,
  playDamageSound,
  playLevelUpSound,
  playGameOverSound,
  playMoveSound,
  isSoundEnabled,
  toggleSound,
} from './utils/audio';
import { ScoreHeader } from './components/ScoreHeader';
import { GameBoard } from './components/GameBoard';
import { MobileControls } from './components/MobileControls';
import { HowToPlay } from './components/HowToPlay';
import { GameOverModal } from './components/GameOverModal';

export default function App() {
  // Player Position (0 to 19 on X-axis, fixed at Y=19)
  const [playerX, setPlayerX] = useState<number>(10);
  const [playerFacing, setPlayerFacing] = useState<'left' | 'right'>('right');

  // Falling Items
  const [fallingItems, setFallingItems] = useState<FallingItem[]>([]);

  // Floating score feedback texts
  const [floatingTexts, setFloatingTexts] = useState<
    { id: number; x: number; y: number; text: string; color: string }[]
  >([]);

  // Game Status
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [isDamaged, setIsDamaged] = useState<boolean>(false);
  const [isNewHighScore, setIsNewHighScore] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(true);

  // Stats
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    highScore: 0,
    hp: MAX_HP,
    maxHp: MAX_HP,
    collectedA: 0,
    collectedB: 0,
    collectedC: 0,
    collectedD: 0,
    hitF: 0,
    dodgedF: 0,
    level: 1,
    timeSurvived: 0,
  });

  // Refs for tracking state inside intervals / loops
  const playerXRef = useRef<number>(10);
  const fallingItemsRef = useRef<FallingItem[]>([]);
  const statsRef = useRef<GameStats>(stats);
  const gameStatusRef = useRef<GameStatus>('playing');
  const nextItemIdRef = useRef<number>(1);
  const nextFloatingIdRef = useRef<number>(1);
  const keysPressedRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const tickCountRef = useRef<number>(0);
  const lastLevelRef = useRef<number>(1);

  // Synchronize refs
  playerXRef.current = playerX;
  fallingItemsRef.current = fallingItems;
  statsRef.current = stats;
  gameStatusRef.current = gameStatus;

  // Load High Score and Sound Settings from localStorage on mount
  useEffect(() => {
    try {
      const savedHighScore = localStorage.getItem('kmutnb_high_score');
      if (savedHighScore) {
        const parsed = parseInt(savedHighScore, 10);
        if (!isNaN(parsed)) {
          setStats((prev) => ({ ...prev, highScore: parsed }));
        }
      }
      const soundSetting = localStorage.getItem('kmutnb_sound_enabled');
      if (soundSetting !== null) {
        const isEnabled = soundSetting === 'true';
        setSoundOn(isEnabled);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  // Sound toggle handler
  const handleToggleSound = () => {
    const nextState = toggleSound();
    setSoundOn(nextState);
    try {
      localStorage.setItem('kmutnb_sound_enabled', String(nextState));
    } catch {
      // Ignore
    }
  };

  // Add floating feedback animation (+100, -1 HP)
  const addFloatingText = (x: number, y: number, text: string, color: string) => {
    const id = nextFloatingIdRef.current++;
    setFloatingTexts((prev) => [...prev, { id, x, y, text, color }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 800);
  };

  // Move Player Left
  const moveLeft = useCallback(() => {
    if (gameStatusRef.current !== 'playing') return;
    setPlayerX((prev) => {
      const next = Math.max(0, prev - 1);
      playerXRef.current = next;
      return next;
    });
    setPlayerFacing('left');
    playMoveSound();
  }, []);

  // Move Player Right
  const moveRight = useCallback(() => {
    if (gameStatusRef.current !== 'playing') return;
    setPlayerX((prev) => {
      const next = Math.min(GRID_SIZE - 1, prev + 1);
      playerXRef.current = next;
      return next;
    });
    setPlayerFacing('right');
    playMoveSound();
  }, []);

  // Restart Game
  const restartGame = useCallback(() => {
    const currentHigh = statsRef.current.highScore;
    const initialStats: GameStats = {
      score: 0,
      highScore: currentHigh,
      hp: MAX_HP,
      maxHp: MAX_HP,
      collectedA: 0,
      collectedB: 0,
      collectedC: 0,
      collectedD: 0,
      hitF: 0,
      dodgedF: 0,
      level: 1,
      timeSurvived: 0,
    };
    statsRef.current = initialStats;
    setStats(initialStats);
    setFallingItems([]);
    fallingItemsRef.current = [];
    setPlayerX(10);
    playerXRef.current = 10;
    setIsDamaged(false);
    setIsNewHighScore(false);
    tickCountRef.current = 0;
    lastLevelRef.current = 1;
    setGameStatus('playing');
    gameStatusRef.current = 'playing';
  }, []);

  // Toggle Pause
  const togglePause = useCallback(() => {
    if (gameStatus === 'playing') {
      setGameStatus('paused');
    } else if (gameStatus === 'paused') {
      setGameStatus('playing');
    }
  }, [gameStatus]);

  // Helper to detect Left / Right keys accurately across layouts and codes
  const isLeftKey = (e: KeyboardEvent) => {
    return (
      e.code === 'KeyA' ||
      e.code === 'ArrowLeft' ||
      e.key === 'a' ||
      e.key === 'A' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ฟ' ||
      e.key === 'ฤ'
    );
  };

  const isRightKey = (e: KeyboardEvent) => {
    return (
      e.code === 'KeyD' ||
      e.code === 'ArrowRight' ||
      e.key === 'd' ||
      e.key === 'D' ||
      e.key === 'ArrowRight' ||
      e.key === 'ด' ||
      e.key === 'ก'
    );
  };

  // Handle Keyboard Inputs (A / D, Left / Right, Spacebar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys & space
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Space'].includes(e.key) || e.code === 'Space') {
        e.preventDefault();
      }

      if (e.key === ' ' || e.code === 'Space') {
        if (gameStatusRef.current === 'gameover') {
          restartGame();
        } else {
          togglePause();
        }
        return;
      }

      if (gameStatusRef.current !== 'playing') return;

      if (isLeftKey(e)) {
        if (!keysPressedRef.current.left) {
          keysPressedRef.current.left = true;
          moveLeft();
        }
      } else if (isRightKey(e)) {
        if (!keysPressedRef.current.right) {
          keysPressedRef.current.right = true;
          moveRight();
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (isLeftKey(e)) {
        keysPressedRef.current.left = false;
      }
      if (isRightKey(e)) {
        keysPressedRef.current.right = false;
      }
    };

    const handleBlur = () => {
      keysPressedRef.current.left = false;
      keysPressedRef.current.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [moveLeft, moveRight, restartGame, togglePause]);

  // Smooth continuous keyboard movement ticker (holding A or D or Arrows)
  useEffect(() => {
    const moveInterval = setInterval(() => {
      if (gameStatusRef.current !== 'playing') return;
      const { left, right } = keysPressedRef.current;
      if (left && !right) {
        moveLeft();
      } else if (right && !left) {
        moveRight();
      }
    }, 90);

    return () => clearInterval(moveInterval);
  }, [moveLeft, moveRight]);

  // Main Game Ticker (Item movement, spawns, collision & difficulty)
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    // Calculate tick speed based on current level
    // Level 1: 160ms -> Level 8+: 70ms
    const tickIntervalMs = Math.max(65, 165 - (stats.level - 1) * 14);

    const gameInterval = setInterval(() => {
      if (gameStatusRef.current !== 'playing') return;

      tickCountRef.current += 1;
      const currentLevel = statsRef.current.level;
      const currentPlayerX = playerXRef.current;

      // 1. Move existing items down by 1 row
      const currentItems = [...fallingItemsRef.current];
      const remainingItems: FallingItem[] = [];

      let scoreDelta = 0;
      let hpDelta = 0;
      let countA = 0;
      let countB = 0;
      let countC = 0;
      let countD = 0;
      let hitFDelta = 0;
      let dodgedFDelta = 0;
      let tookDamage = false;

      for (const item of currentItems) {
        const nextY = item.y + 1;

        if (nextY >= GRID_SIZE - 1) {
          // Reached bottom row (Row 19)
          // Wide Catcher Tray allows catching items within 1 cell distance (left, center, right)
          const isCaughtByTray = Math.abs(item.x - currentPlayerX) <= 1;

          if (isCaughtByTray) {
            // Collision with Student's Grade Catcher Tray!
            if (item.grade === 'A') {
              scoreDelta += 100;
              countA += 1;
              playCollectHighGradeSound();
              addFloatingText(item.x, 18, '+100 A', '#4ade80');
            } else if (item.grade === 'B') {
              scoreDelta += 50;
              countB += 1;
              playCollectHighGradeSound();
              addFloatingText(item.x, 18, '+50 B', '#38bdf8');
            } else if (item.grade === 'C') {
              scoreDelta += 25;
              countC += 1;
              playCollectGradeSound();
              addFloatingText(item.x, 18, '+25 C', '#facc15');
            } else if (item.grade === 'D') {
              scoreDelta += 10;
              countD += 1;
              playCollectGradeSound();
              addFloatingText(item.x, 18, '+10 D', '#fb923c');
            } else if (item.grade === 'F') {
              // Hit by Grade F -> lose 1 HP!
              hpDelta -= 1;
              hitFDelta += 1;
              tookDamage = true;
              playDamageSound();
              addFloatingText(item.x, 18, '-1 HP 💔', '#f87171');
            }
          } else {
            // Missed item
            if (item.grade === 'F') {
              // Safely dodged an F!
              dodgedFDelta += 1;
            }
          }
          // Item disappears from board
        } else {
          // Still falling
          remainingItems.push({
            ...item,
            y: nextY,
          });
        }
      }

      // 2. Handle Item Spawning
      // Spawn every 3-4 ticks on low levels, more frequently on higher levels
      const spawnFrequency = Math.max(2, 4 - Math.floor(currentLevel / 3));
      if (tickCountRef.current % spawnFrequency === 0) {
        const randomX = Math.floor(Math.random() * GRID_SIZE);
        const gradeType: GradeType = getRandomGrade(currentLevel);
        const config = GRADE_CONFIGS[gradeType];

        remainingItems.push({
          id: nextItemIdRef.current++,
          x: randomX,
          y: 0,
          grade: gradeType,
          color: config.color,
          points: config.points,
        });

        // Chance of spawning a second item simultaneously at high levels
        if (currentLevel >= 4 && Math.random() < 0.35) {
          const secondX = (randomX + 5 + Math.floor(Math.random() * 10)) % GRID_SIZE;
          const secondGrade = getRandomGrade(currentLevel);
          const secondConfig = GRADE_CONFIGS[secondGrade];

          remainingItems.push({
            id: nextItemIdRef.current++,
            x: secondX,
            y: 0,
            grade: secondGrade,
            color: secondConfig.color,
            points: secondConfig.points,
          });
        }
      }

      // Update state
      setFallingItems(remainingItems);
      fallingItemsRef.current = remainingItems;

      if (tookDamage) {
        setIsDamaged(true);
        setTimeout(() => setIsDamaged(false), 300);
      }

      // Update stats
      setStats((prev) => {
        const newScore = prev.score + scoreDelta;
        const newHp = Math.max(0, prev.hp + hpDelta);
        const newLevel = Math.min(9, 1 + Math.floor(newScore / 350));
        const newHigh = Math.max(prev.highScore, newScore);

        if (newHigh > prev.highScore) {
          try {
            localStorage.setItem('kmutnb_high_score', String(newHigh));
          } catch {
            // Ignore
          }
        }

        // Check level up jingle
        if (newLevel > lastLevelRef.current) {
          lastLevelRef.current = newLevel;
          playLevelUpSound();
          addFloatingText(9, 10, `UP! LEVEL ${newLevel}`, '#f97316');
        }

        // Check Game Over condition (HP <= 0)
        if (newHp <= 0) {
          setGameStatus('gameover');
          gameStatusRef.current = 'gameover';
          playGameOverSound();
          if (newScore > prev.highScore && prev.highScore > 0) {
            setIsNewHighScore(true);
          }
        }

        return {
          ...prev,
          score: newScore,
          highScore: newHigh,
          hp: newHp,
          collectedA: prev.collectedA + countA,
          collectedB: prev.collectedB + countB,
          collectedC: prev.collectedC + countC,
          collectedD: prev.collectedD + countD,
          hitF: prev.hitF + hitFDelta,
          dodgedF: prev.dodgedF + dodgedFDelta,
          level: newLevel,
        };
      });
    }, tickIntervalMs);

    return () => clearInterval(gameInterval);
  }, [gameStatus, stats.level]);

  return (
    <main
      tabIndex={0}
      className={`min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-start py-4 px-3 sm:px-4 outline-none ${isDamaged ? 'shake-screen' : ''}`}
    >
      {/* Container Frame */}
      <div className="w-full max-w-lg flex flex-col items-center">
        {/* Score & Header */}
        <ScoreHeader
          score={stats.score}
          highScore={stats.highScore}
          hp={stats.hp}
          maxHp={stats.maxHp}
          level={stats.level}
          isSoundOn={soundOn}
          onToggleSound={handleToggleSound}
          gameStatus={gameStatus}
          onTogglePause={togglePause}
          onRestart={restartGame}
        />

        {/* 20x20 Interactive Game Board */}
        <GameBoard
          playerX={playerX}
          fallingItems={fallingItems}
          playerFacing={playerFacing}
          isDamaged={isDamaged}
          floatingTexts={floatingTexts}
        />

        {/* Mobile Touch Controls */}
        <MobileControls
          onMoveLeft={moveLeft}
          onMoveRight={moveRight}
          disabled={gameStatus !== 'playing'}
        />

        {/* Short & Clear How to Play Guide */}
        <HowToPlay />

        {/* Footer info */}
        <footer className="mt-4 mb-2 text-center text-zinc-500 text-[11px] font-mono">
          <p>© KMUTNB Survival • มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ</p>
        </footer>
      </div>

      {/* Game Over Modal */}
      {gameStatus === 'gameover' && (
        <GameOverModal
          stats={stats}
          isNewHighScore={isNewHighScore}
          onRestart={restartGame}
        />
      )}
    </main>
  );
}
