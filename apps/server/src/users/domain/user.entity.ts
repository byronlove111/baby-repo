import { TrackProgress } from "../../progress/domain/track-progress.decorator";

export class User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;

  // 🎯 PROPRIÉTÉS TRACKÉES AUTOMATIQUEMENT AVEC PRIORITÉS !
  // P1 = 🔴 Critique | P2 = 🟠 Important | P3 = 🟡 Utile | P4 = 🟢 Optionnel (défaut)

  @TrackProgress("Ajoute ta date de naissance", "/profile/personal", "P2")
  dateOfBirth?: Date;

  @TrackProgress("Ajoute ton numéro de téléphone", "/profile/contact", "P1")
  phone?: string;

  // Adresse - Important pour la localisation
  @TrackProgress("Renseigne ton adresse", "/profile/address", "P2")
  address?: string;

  @TrackProgress("Indique ta ville", "/profile/address", "P2")
  city?: string;

  @TrackProgress("Ajoute ton code postal", "/profile/address", "P3")
  postalCode?: string;

  @TrackProgress("Précise ton pays", "/profile/address", "P2")
  country?: string;

  // Informations professionnelles
  @TrackProgress("Indique ta profession", "/profile/professional", "P2")
  profession?: string;

  @TrackProgress("Ajoute le nom de ton entreprise", "/profile/professional", "P3")
  company?: string;

  // Informations personnelles
  @TrackProgress("Écris une bio pour te présenter", "/profile/bio", "P3")
  bio?: string;

  @TrackProgress("Ajoute l'URL de ton site web", "/profile/links", "P4")
  website?: string;

  // Préférences
  @TrackProgress("Choisis ta langue préférée", "/settings/language", "P3")
  language?: string;

  @TrackProgress("Configure ton fuseau horaire", "/settings/timezone", "P4")
  timezone?: string;

  @TrackProgress("Abonne-toi à notre newsletter", "/settings/notifications", "P4")
  newsletter: boolean;

  // Statut du compte - Ces champs ne sont pas trackés car gérés par le système
  isActive: boolean;
  isVerified: boolean;
  lastLoginAt?: Date;

  createdAt: Date;
  updatedAt: Date;

  // Méthodes utilitaires
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  get age(): number | null {
    if (!this.dateOfBirth) return null;
    const today = new Date();
    const birth = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age;
  }

  get isAdult(): boolean {
    const age = this.age;
    return age !== null && age >= 18;
  }
}

