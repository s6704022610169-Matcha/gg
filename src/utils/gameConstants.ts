import { GradeConfig, GradeType } from '../types';

export const GRID_SIZE = 20; // 20x20 grid as requested
export const MAX_HP = 3;

export const GRADE_CONFIGS: Record<GradeType, GradeConfig> = {
  A: {
    grade: 'A',
    points: 100,
    label: 'เกรด A',
    color: '#22c55e', // Emerald Green
    bgColor: 'bg-emerald-950/80',
    borderColor: 'border-emerald-500',
    textColor: 'text-emerald-300',
    weight: 15,
    description: '+100 คะแนน (ยอดเยี่ยม!)',
  },
  B: {
    grade: 'B',
    points: 50,
    label: 'เกรด B',
    color: '#06b6d4', // Cyan
    bgColor: 'bg-cyan-950/80',
    borderColor: 'border-cyan-500',
    textColor: 'text-cyan-300',
    weight: 25,
    description: '+50 คะแนน (ดีมาก)',
  },
  C: {
    grade: 'C',
    points: 25,
    label: 'เกรด C',
    color: '#eab308', // Yellow / Amber
    bgColor: 'bg-amber-950/80',
    borderColor: 'border-amber-500',
    textColor: 'text-amber-300',
    weight: 30,
    description: '+25 คะแนน (ผ่านสบาย)',
  },
  D: {
    grade: 'D',
    points: 10,
    label: 'เกรด D',
    color: '#f97316', // Orange
    bgColor: 'bg-orange-950/80',
    borderColor: 'border-orange-500',
    textColor: 'text-orange-300',
    weight: 20,
    description: '+10 คะแนน (ด็อกเกอร์รอดหวุดหวิด)',
  },
  F: {
    grade: 'F',
    points: 0,
    label: 'เกรด F',
    color: '#ef4444', // Danger Red
    bgColor: 'bg-rose-950/90',
    borderColor: 'border-red-500',
    textColor: 'text-red-400',
    weight: 18,
    description: '⚠️ ลด HP 1 แต้ม (หนีให้พ้น!)',
  },
};

export const LEVEL_NAMES = [
  'ปี 1 เทอม 1 (ปรับพื้นฐาน)',
  'ปี 1 เทอม 2 (แคลคูลัส & ฟิสิกส์)',
  'ปี 2 เทอม 1 (เข้าภาควิชา)',
  'ปี 2 เทอม 2 (วิชาแล็บสุดโหด)',
  'ปี 3 เทอม 1 (มิดเทอมสะท้าน)',
  'ปี 3 เทอม 2 (ฝึกงานสหกิจ)',
  'ปี 4 เทอม 1 (โปรเจกต์จบเริ่มแล้ว)',
  'ปี 4 เทอม 2 (สอบจบเกียรตินิยม)',
  'ปริญญาเอก มจพ. (ระดับตำนาน)',
];

export function getLevelName(level: number): string {
  const index = Math.min(level - 1, LEVEL_NAMES.length - 1);
  return LEVEL_NAMES[Math.max(0, index)];
}

export function getRandomGrade(level: number): GradeType {
  // As level increases, F grade probability slightly increases
  const fWeight = Math.min(15 + level * 3, 35);
  const aWeight = Math.max(18 - Math.floor(level / 2), 10);
  const bWeight = 25;
  const cWeight = 25;
  const dWeight = 18;

  const totalWeight = aWeight + bWeight + cWeight + dWeight + fWeight;
  const randomVal = Math.random() * totalWeight;

  if (randomVal < aWeight) return 'A';
  if (randomVal < aWeight + bWeight) return 'B';
  if (randomVal < aWeight + bWeight + cWeight) return 'C';
  if (randomVal < aWeight + bWeight + cWeight + dWeight) return 'D';
  return 'F';
}

export function calculateRank(score: number): { title: string; gpa: string; badge: string; color: string } {
  if (score >= 3500) {
    return { title: 'เกียรตินิยมอันดับ 1 เหรียญทอง มจพ.', gpa: '4.00', badge: '🏆', color: 'text-amber-300' };
  }
  if (score >= 2500) {
    return { title: 'เกียรตินิยมอันดับ 1', gpa: '3.65', badge: '🥇', color: 'text-yellow-400' };
  }
  if (score >= 1800) {
    return { title: 'เกียรตินิยมอันดับ 2', gpa: '3.35', badge: '🥈', color: 'text-sky-300' };
  }
  if (score >= 1200) {
    return { title: 'บัณฑิต มจพ. เกรดเฉลี่ยสวยงาม', gpa: '2.85', badge: '🎓', color: 'text-emerald-400' };
  }
  if (score >= 600) {
    return { title: 'รอดโปรหวุดหวิด จบการศึกษาสำเร็จ', gpa: '2.30', badge: '📜', color: 'text-orange-300' };
  }
  return { title: 'ติดโปรสูง โดนรีไทร์กลางเทอม', gpa: '1.45', badge: '⚡', color: 'text-red-400' };
}
