// 🎯 TYPES PROGRESS - Synchronisés avec le backend
// Ces types correspondent exactement aux interfaces du backend
export type Priority = 'P1' | 'P2' | 'P3' | 'P4';

export interface ProgressItem {
  property: string;
  message: string;
  link: string;
  priority: Priority;
  weight?: number;
}

export interface UserProgress {
  percentage: number;
  completed: number;
  total: number;
  completedItems: ProgressItem[];
  missingItems: ProgressItem[];
  byPriority: {
    P1: { completed: number; total: number; percentage: number };
    P2: { completed: number; total: number; percentage: number };
    P3: { completed: number; total: number; percentage: number };
    P4: { completed: number; total: number; percentage: number };
  };
}