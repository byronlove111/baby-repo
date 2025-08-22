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
    .optional(),

  phone: z
    .string()
    .optional(),

  // Adresse
  address: z
    .string()
    .optional(),
  
  city: z
    .string()
    .optional(),
  
  postalCode: z
    .string()
    .optional(),
  
  country: z
    .string()
    .optional(),

  // Informations professionnelles
  profession: z
    .string()
    .optional(),
  
  company: z
    .string()
    .optional(),

  // Informations personnelles
  bio: z
    .string()
    .optional(),
  
  website: z
    .string()
    .optional(),

  // Préférences
  language: z
    .string()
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