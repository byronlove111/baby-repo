# Users API

## Architecture

Cette feature suit le pattern **Controller → Service → Repository** :

- **Controller** (`users.controller.ts`) : Gestion des requêtes HTTP, validation des paramètres
- **Service** (`users.service.ts`) : Logique métier, validation des règles business
- **Repository** (`repositories/user.repository.ts`) : Accès aux données, requêtes Prisma

## Endpoints

### POST /api/users
Créer un nouvel utilisateur

**Body requis :**
```json
{
  "email": "string (email valide)",
  "firstName": "string (2-50 caractères)",
  "lastName": "string (2-50 caractères)"
}
```

**Body optionnel :**
```json
{
  "dateOfBirth": "string (format ISO date)",
  "phone": "string (format français)",
  "address": "string",
  "city": "string",
  "postalCode": "string (5 chiffres)",
  "country": "string",
  "profession": "string",
  "company": "string",
  "bio": "string (10-500 caractères)",
  "avatar": "string (URL)",
  "website": "string (URL)",
  "language": "fr|en|es|de|it",
  "timezone": "string",
  "newsletter": "boolean"
}
```

### GET /api/users
Récupérer tous les utilisateurs avec filtres et pagination

**Query parameters :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10)
- `sortBy` : Champ de tri (createdAt|firstName|lastName|email)
- `sortOrder` : Ordre de tri (asc|desc)
- `city` : Filtrer par ville
- `profession` : Filtrer par profession
- `isActive` : Filtrer par statut actif (true|false)
- `isVerified` : Filtrer par statut vérifié (true|false)
- `ageMin` : Âge minimum
- `ageMax` : Âge maximum

### GET /api/users/:id
Récupérer un utilisateur par ID

### GET /api/users/email/:email
Récupérer un utilisateur par email

### PUT /api/users/:id
Mettre à jour un utilisateur

### DELETE /api/users/:id
Supprimer définitivement un utilisateur

### PUT /api/users/:id/soft-delete
Désactiver un utilisateur (suppression logique)

### PUT /api/users/:id/last-login
Mettre à jour la date de dernière connexion

### GET /api/users/statistics
Récupérer les statistiques des utilisateurs

### GET /api/users/search/city/:city
Rechercher des utilisateurs par ville

### GET /api/users/search/profession/:profession
Rechercher des utilisateurs par profession

## Modèle de données

### User Entity
```typescript
{
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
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
  newsletter: boolean;
  isActive: boolean;
  isVerified: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## Validation

- **Email** : Format email valide, unique
- **Téléphone** : Format français (`^(\+33|0)[1-9](\d{8})$`)
- **Code postal** : 5 chiffres
- **Âge minimum** : 13 ans
- **Langues supportées** : fr, en, es, de, it

## Erreurs

- **400 Bad Request** : Données de validation invalides
- **404 Not Found** : Utilisateur non trouvé
- **409 Conflict** : Email déjà utilisé

## Exemples

Voir `examples/user-examples.json` pour des exemples de payloads.