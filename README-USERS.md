# 🍊 Baby Chataigne - Guide d'utilisation

## 📝 Fonctionnalités du formulaire utilisateur

### ✅ Champs obligatoires
- **Email** : Adresse email valide et unique
- **Prénom** : 2-50 caractères
- **Nom** : 2-50 caractères
- **Conditions d'utilisation** : Acceptation obligatoire

### 🔄 Champs optionnels

#### 🏠 Informations personnelles
- **Date de naissance** : L'utilisateur doit avoir au moins 13 ans
- **Téléphone** : Format français (ex: 0123456789 ou +33123456789)

#### 📍 Adresse
- **Adresse** : Adresse complète (max 200 caractères)
- **Ville** : Nom de la ville (max 100 caractères)
- **Code postal** : Code postal français à 5 chiffres
- **Pays** : Nom du pays (défaut: France)

#### 💼 Informations professionnelles
- **Profession** : Métier/fonction (max 100 caractères)
- **Entreprise** : Nom de l'entreprise (max 100 caractères)
- **Site web** : URL du site personnel/professionnel

#### 👤 Profil
- **Biographie** : Description personnelle (max 500 caractères)
- **Langue préférée** : Français, Anglais, Espagnol, Allemand, Italien
- **Newsletter** : Abonnement aux actualités

## 🎯 Processus de création

### Étape 1/4 : Informations personnelles
- Saisie des informations de base (nom, prénom, email)
- Date de naissance et téléphone optionnels

### Étape 2/4 : Coordonnées
- Adresse complète optionnelle
- Ville, code postal et pays

### Étape 3/4 : Informations professionnelles
- Profession et entreprise
- Site web personnel
- Biographie

### Étape 4/4 : Finalisation
- Choix de la langue
- Abonnement newsletter
- Acceptation des conditions (obligatoire)

## 🚀 Démarrage de l'application

### Prérequis
1. Nettoyer les ports si nécessaire :
   ```bash
   ./kill-ports.sh
   ```

2. Démarrer le backend (port 3001) :
   ```bash
   cd apps/server
   npm run dev
   ```

3. Démarrer le frontend (port 3000) :
   ```bash
   cd apps/web
   npm run dev
   ```

### Interface utilisateur
- **Dashboard moderne** avec shadcn/ui
- **Formulaire multi-étapes** avec validation en temps réel
- **Liste des utilisateurs** avec affichage des détails
- **Statistiques** des comptes créés

## 🛠 Validation des données

### Backend (NestJS + Class-validator)
- Validation stricte des formats (email, téléphone, URL)
- Vérification de l'unicité de l'email
- Contrôle de l'âge minimum (13 ans)

### Frontend (React Hook Form + Zod)
- Validation en temps réel
- Messages d'erreur contextuels
- Progression visuelle du formulaire

## 🎨 Design et UX

### Composants shadcn/ui
- Design system moderne et accessible
- Thème cohérent avec variables CSS
- Animations fluides

### Fonctionnalités UX
- Formulaire multi-étapes pour une meilleure expérience
- Barre de progression
- Cartes utilisateur interactives
- Badges de statut (actif, vérifié)

## 📊 Données affichées

Pour chaque utilisateur créé, l'interface affiche :
- **Informations de base** : nom complet, email
- **Âge calculé** à partir de la date de naissance
- **Localisation** : ville et pays
- **Profession** et entreprise
- **Contact** : téléphone, site web
- **Statuts** : compte actif/vérifié
- **Date d'inscription**

## 🔧 Architecture technique

### Backend
- **Pattern** : Controller → Service → Repository
- **Validation** : DTOs avec class-validator
- **Base de données** : SQLite avec Prisma ORM
- **API** : REST avec NestJS

### Frontend
- **Framework** : Next.js 14 avec App Router
- **UI** : shadcn/ui + Tailwind CSS
- **Validation** : React Hook Form + Zod
- **State** : useState pour la gestion locale