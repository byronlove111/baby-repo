export const PROGRESS_TRACKER_TOKEN = Symbol('PROGRESS_TRACKER_TOKEN');

export type Priority = 'P1' | 'P2' | 'P3' | 'P4';

export interface ProgressItem {
  property: string;
  message: string;
  link: string;
  priority: Priority;
  weight?: number; // Pour pondérer certains items (par défaut 1)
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

export interface IProgressTracker {
  getRegisteredItems(): ProgressItem[];
  calculateProgress(user: any): UserProgress;
  registerItem(item: ProgressItem): void;
}