import { z } from "zod"

export const createUserSchema = z.object({
  // Champs obligatoires
  email: z
    .string()
    .min(1, "L'email est requis")
    .email("Format d'email invalide"),
  
  firstName: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères")
    .max(50, "Le prénom ne peut pas dépasser 50 caractères"),
  
  lastName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères"),

  // Champs optionnels
  dateOfBirth: z
    .string()
    .optional()
    .refine((date) => {
      if (!date) return true;
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 13;
    }, "L'utilisateur doit avoir au moins 13 ans"),

  phone: z
    .string()
    .optional()
    .refine((phone) => {
      if (!phone) return true;
      return /^(\+33|0)[1-9](\d{8})$/.test(phone);
    }, "Le numéro de téléphone doit être au format français valide"),

  // Adresse
  address: z
    .string()
    .max(200, "L'adresse ne peut pas dépasser 200 caractères")
    .optional(),
  
  city: z
    .string()
    .max(100, "La ville ne peut pas dépasser 100 caractères")
    .optional(),
  
  postalCode: z
    .string()
    .optional()
    .refine((code) => {
      if (!code) return true;
      return /^\d{5}$/.test(code);
    }, "Le code postal doit contenir 5 chiffres"),
  
  country: z
    .string()
    .max(100, "Le pays ne peut pas dépasser 100 caractères")
    .optional(),

  // Informations professionnelles
  profession: z
    .string()
    .max(100, "La profession ne peut pas dépasser 100 caractères")
    .optional(),
  
  company: z
    .string()
    .max(100, "L'entreprise ne peut pas dépasser 100 caractères")
    .optional(),

  // Informations personnelles
  bio: z
    .string()
    .max(500, "La biographie ne peut pas dépasser 500 caractères")
    .optional(),
  
  website: z
    .string()
    .optional()
    .refine((url) => {
      if (!url) return true;
      try {
        new URL(url);
        return true;
      } catch {
        return false;
      }
    }, "L'URL du site web n'est pas valide"),

  // Préférences
  language: z
    .enum(['fr', 'en', 'es', 'de', 'it'])
    .optional(),
  
  timezone: z
    .string()
    .optional(),
  
  newsletter: z
    .boolean()
    .optional(),

  // Validation des conditions
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, "Vous devez accepter les conditions d'utilisation"),
})

export type CreateUserFormData = z.infer<typeof createUserSchema>