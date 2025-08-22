import { Module } from '@nestjs/common';
import { ProgressTrackerService } from './infrastructure/progress-tracker.service';
import { PROGRESS_TRACKER_TOKEN } from './domain/progress-tracker.interface';

/**
 * 🎯 MODULE PROGRESS - Système générique de tracking de completion
 * 
 * Ce module peut être utilisé par N'IMPORTE QUELLE entité !
 * - Users, Products, Orders, etc.
 * - Système basé sur des decorators @TrackProgress
 * - Calcul automatique du progress avec priorités P1/P2/P3/P4
 * 
 * Usage dans une autre entité :
 * ```typescript
 * export class Product {
 *   @TrackProgress("Ajoute un nom", "/product/name", "P1")
 *   name?: string;
 * }
 * ```
 */
@Module({
  providers: [
    {
      provide: PROGRESS_TRACKER_TOKEN,
      useClass: ProgressTrackerService,
    },
    ProgressTrackerService, // Pour l'injection directe si besoin
  ],
  exports: [
    PROGRESS_TRACKER_TOKEN,
    ProgressTrackerService,
  ],
})
export class ProgressModule {}