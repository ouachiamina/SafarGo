# SafarGo — Guide de démarrage

## Structure du projet

```
safarGo/
├── frontend/    → Application React (Vite + TypeScript)
├── backend/     → API Express (TypeScript)
└── README.md
```

## Prérequis

- **Node.js** v18+ → https://nodejs.org
- **npm** (inclus avec Node.js)

---

## Lancer le Backend (API)

Ouvrez un terminal dans le dossier `backend/` :

```bash
npm install
npm run dev
```

✅ L'API démarre sur **http://localhost:8080**

---

## Lancer le Frontend (React)

Ouvrez un **deuxième terminal** dans le dossier `frontend/` :

```bash
npm install
npm run dev
```

✅ L'application s'ouvre sur **http://localhost:5173**

---

## Connexion avec Laravel

Quand vous avez votre backend Laravel prêt, modifiez la ligne dans
`frontend/src/api/client.ts` :

```ts
// Remplacez cette ligne :
baseURL: "/api",

// Par l'URL de votre Laravel :
baseURL: "http://votre-laravel.test/api",
```

---

## Routes API disponibles

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| POST | /api/auth/logout | Déconnexion |
| GET | /api/auth/user | Profil utilisateur |
| PUT | /api/auth/user | Modifier le profil |
| POST | /api/auth/forgot-password | Code de réinitialisation |
| POST | /api/auth/reset-password | Réinitialiser mot de passe |
| GET | /api/voyages | Liste des voyages |
| GET | /api/reservations | Mes réservations |
| POST | /api/reservations | Créer une réservation |
| PUT | /api/reservations/:id/cancel | Annuler |
| GET | /api/paiements/methods | Mes cartes |
| POST | /api/paiements/methods | Ajouter une carte |
| POST | /api/paiements/pay | Payer une réservation |
| GET | /api/paiements/history | Historique des paiements |
