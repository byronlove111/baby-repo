export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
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
  lastLoginAt?: string;
  
  createdAt: string;
  updatedAt: string;
  posts?: any[];
}

export interface CreateUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  profession?: string;
  company?: string;
  bio?: string;
  avatar?: string;
  website?: string;
  language?: string;
  timezone?: string;
  newsletter?: boolean;
}

export interface CreateUserFormData extends CreateUserRequest {
  // Pour le formulaire, on peut avoir des validations supplémentaires
  confirmPassword?: string;
  agreeToTerms: boolean;
}