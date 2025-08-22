# 🍊 Baby Chataigne

Un monorepo moderne avec **Turborepo**, **Next.js**, **NestJS** et **Prisma**.

## 🚀 Structure du projet

```
baby-chataigne/
├── apps/
│   ├── web/          # Frontend Next.js (port 3000)
│   └── server/       # Backend NestJS (port 3001)
├── packages/         # Packages partagés (futurs)
├── turbo.json        # Configuration Turborepo
└── package.json      # Scripts du monorepo
```

## ✨ Technologies

- **🏗️ Turborepo** - Build system optimisé pour monorepos
- **⚛️ Next.js 14** - Framework React avec App Router
- **🟡 NestJS** - Framework Node.js pour APIs robustes
- **💾 Prisma** - ORM type-safe pour la base de données
- **🗃️ SQLite** - Base de données locale (dev)
- **📘 TypeScript** - Type safety partout

## 🚦 Démarrage rapide

### Installation

```bash
npm install
```

### Setup initial de la base de données

```bash
npm run setup
```

### Lancement en développement

```bash
npm run dev
```

Cette commande lance :
- Frontend sur http://localhost:3000
- Backend sur http://localhost:3001

## 📝 Scripts disponibles

### Monorepo
- `npm run dev` - Lance frontend + backend en parallèle
- `npm run build` - Build tous les packages
- `npm run lint` - Lint tous les packages
- `npm run setup` - Setup initial de la DB

### Backend (apps/server)
- `npm run db:generate` - Génère le client Prisma
- `npm run db:push` - Synchronise le schéma avec la DB
- `npm run db:studio` - Lance Prisma Studio

## 🗄️ Base de données

Le projet utilise **Prisma** avec **SQLite** pour le développement local.

### Modèles disponibles

- **User** - Utilisateurs de l'application
- **Post** - Articles liés aux utilisateurs

### Exemple d'utilisation

L'interface web inclut une démo de gestion d'utilisateurs qui montre :
- Création d'utilisateurs
- Affichage de la liste des utilisateurs
- Communication frontend ↔ backend
- Intégration avec Prisma

## 🏗️ Architecture

### Frontend (Next.js)
- **App Router** avec TypeScript
- **Components** modernes et responsives
- **API calls** vers le backend NestJS
- **Styling** avec CSS moderne

### Backend (NestJS)
- **Modules** organisés (Users, Prisma)
- **Controllers** RESTful
- **Services** avec injection de dépendances
- **Prisma** pour l'accès aux données

### Turborepo
- **Caching intelligent** des builds
- **Exécution parallèle** des tâches
- **Hot reload** coordonné

## 🎯 Prochaines étapes

1. **Authentication** - Ajouter JWT/sessions
2. **Packages partagés** - Types, utils communs
3. **Testing** - Jest, Cypress
4. **Deployment** - Docker, CI/CD
5. **Database** - Migration vers PostgreSQL

## 🤝 Contribution

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

Fait avec ❤️ et beaucoup de ☕