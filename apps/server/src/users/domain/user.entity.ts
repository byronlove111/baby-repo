export class User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  phone?: string;

  // Adresse
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;

  // Informations professionnelles
  profession?: string;
  company?: string;

  // Informations personnelles
  bio?: string;
  avatar?: string;
  website?: string;

  // Préférences
  language?: string;
  timezone?: string;
  newsletter: boolean;

  // Statut du compte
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
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  }

  get isAdult(): boolean {
    const age = this.age;
    return age !== null && age >= 18;
  }
}