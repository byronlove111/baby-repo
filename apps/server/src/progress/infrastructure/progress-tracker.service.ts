import { Injectable } from '@nestjs/common';
import { IProgressTracker, ProgressItem, UserProgress } from '../domain/progress-tracker.interface';

@Injectable()
export class ProgressTrackerService implements IProgressTracker {
  private readonly registeredItems: Map<string, ProgressItem> = new Map();

  registerItem(item: ProgressItem): void {
    this.registeredItems.set(item.property, item);
    console.log(`🎯 Property "${item.property}" registered for progress tracking: "${item.message}"`);
  }

  getRegisteredItems(): ProgressItem[] {
    return Array.from(this.registeredItems.values());
  }

  calculateProgress(user: any): UserProgress {
    const items = this.getRegisteredItems();
    const completedItems: ProgressItem[] = [];
    const missingItems: ProgressItem[] = [];

    // Compteurs par priorité
    const priorityStats = {
      P1: { completed: 0, total: 0 },
      P2: { completed: 0, total: 0 },
      P3: { completed: 0, total: 0 },
      P4: { completed: 0, total: 0 }
    };

    for (const item of items) {
      const value = this.getNestedProperty(user, item.property);
      const isCompleted = this.isPropertyCompleted(value);

      // Compter pour la priorité
      priorityStats[item.priority].total++;
      
      if (isCompleted) {
        completedItems.push(item);
        priorityStats[item.priority].completed++;
      } else {
        missingItems.push(item);
      }
    }

    const total = items.length;
    const completed = completedItems.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 100;

    // Calcul des pourcentages par priorité
    const byPriority = {
      P1: {
        completed: priorityStats.P1.completed,
        total: priorityStats.P1.total,
        percentage: priorityStats.P1.total > 0 
          ? Math.round((priorityStats.P1.completed / priorityStats.P1.total) * 100) 
          : 100
      },
      P2: {
        completed: priorityStats.P2.completed,
        total: priorityStats.P2.total,
        percentage: priorityStats.P2.total > 0 
          ? Math.round((priorityStats.P2.completed / priorityStats.P2.total) * 100) 
          : 100
      },
      P3: {
        completed: priorityStats.P3.completed,
        total: priorityStats.P3.total,
        percentage: priorityStats.P3.total > 0 
          ? Math.round((priorityStats.P3.completed / priorityStats.P3.total) * 100) 
          : 100
      },
      P4: {
        completed: priorityStats.P4.completed,
        total: priorityStats.P4.total,
        percentage: priorityStats.P4.total > 0 
          ? Math.round((priorityStats.P4.completed / priorityStats.P4.total) * 100) 
          : 100
      }
    };

    return {
      percentage,
      completed,
      total,
      completedItems,
      missingItems,
      byPriority,
    };
  }

  private getNestedProperty(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => {
      return current?.[prop];
    }, obj);
  }

  private isPropertyCompleted(value: any): boolean {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string' && value.trim() === '') return false;
    if (typeof value === 'boolean') return value;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }
}