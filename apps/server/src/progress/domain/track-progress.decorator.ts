import { ProgressItem, Priority } from './progress-tracker.interface';

// Registre global invisible qui se remplit tout seul ! 🎯
const GLOBAL_PROGRESS_REGISTRY: ProgressItem[] = [];

/**
 * 🎭 DECORATOR MAGIQUE - TrackProgress
 * 
 * Usage: 
 * @TrackProgress("Message d'erreur", "/lien-pour-corriger")                    // P4 par défaut
 * @TrackProgress("Message d'erreur", "/lien-pour-corriger", "P1")              // Critique
 * @TrackProgress("Message d'erreur", "/lien-pour-corriger", "P2", 2)           // Important avec poids 2
 * 
 * Priorités:
 * - P1: 🔴 Critique (ex: email, nom, prénom) - Bloque le profil
 * - P2: 🟠 Important (ex: téléphone, adresse) - Très recommandé
 * - P3: 🟡 Utile (ex: bio, site web) - Améliore le profil
 * - P4: 🟢 Optionnel (ex: newsletter, préférences) - PAR DÉFAUT
 * 
 * Chaque propriété avec ce decorator s'inscrit automatiquement
 * dans le système de progress. ZERO maintenance centrale !
 * 
 * @param message - Message à afficher si la propriété est manquante
 * @param link - Lien pour corriger/remplir cette propriété
 * @param priority - Priorité P1/P2/P3/P4 (défaut: P4)
 * @param weight - Poids de cette propriété (par défaut 1)
 */
export function TrackProgress(
  message: string, 
  link: string, 
  priority: Priority = 'P4', 
  weight: number = 1
) {
  return function (target: any, propertyKey: string) {
    // 🪄 MAGIE : La propriété s'enregistre elle-même !
    const item: ProgressItem = {
      property: propertyKey,
      message,
      link,
      priority,
      weight,
    };

    // Ajouter au registre global invisible
    GLOBAL_PROGRESS_REGISTRY.push(item);

    console.log(`✨ [DECORATOR] Property "${propertyKey}" auto-registered (${priority}): "${message}"`);
  };
}

/**
 * 🔍 Fonction pour récupérer tous les items enregistrés
 * Cette fonction sera appelée par le service au boot
 */
export function getRegisteredProgressItems(): ProgressItem[] {
  return [...GLOBAL_PROGRESS_REGISTRY];
}

/**
 * 🧹 Pour les tests - permet de vider le registre
 */
export function clearProgressRegistry(): void {
  GLOBAL_PROGRESS_REGISTRY.length = 0;
}