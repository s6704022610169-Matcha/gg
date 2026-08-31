export type GradeType = 'A' | 'B' | 'C' | 'D' | 'F';

export interface FallingItem {
  id: number;
  x: number; // 0 to 19 (column)
  y: number; // 0 to 19 (row)
  grade: GradeType;
  color: string;
  points: number;
  speedMultiplier?: number;
}

export interface GameStats {
  score: number;
  highScore: number;
  hp: number;
  maxHp: number;
  collectedA: number;
  collectedB: number;
  collectedC: number;
  collectedD: number;
  hitF: number;
  dodgedF: number;
  level: number;
  timeSurvived: number; // seconds
}

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

export interface GradeConfig {
  grade: GradeType;
  points: number;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  weight: number;
  description: string;
}
