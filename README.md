# TasteCameroon

Une application web qui valorise le patrimoine culinaire camerounais : plats,
régions, ingrédients et méthodes de préparation — pensée pour la diaspora et
toute personne curieuse de découvrir la cuisine du Cameroun.

## Architecture

Microservices légers derrière une passerelle API Nginx :

```
                     ┌────────────────┐
        navigateur → │  api-gateway   │ (Nginx, port 8080)
                     └───────┬────────┘
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
      recipes-service  users-service    frontend
      (Node/Express)   (Node/Express)    (React)
       + PostgreSQL     + PostgreSQL
```

- **api-gateway** — Nginx. Route `/api/recipes`, `/api/regions` → recipes-service ;
  `/api/auth`, `/api/users` → users-service ; tout le reste → frontend.
- **recipes-service** — expose les plats et régions camerounaises (lecture/écriture).
- **users-service** — inscription, connexion (JWT), gestion des favoris.
- **frontend** — React (Vite), navigation par région, recherche, détail de plat, favoris.

## Lancer le projet

```bash
docker compose up --build
```

Puis ouvrir http://localhost:8080

## Structure

```
tastecameroon/
├── api-gateway/       # Nginx reverse proxy
├── recipes-service/   # Microservice recettes (Node/Express + PostgreSQL)
├── users-service/      # Microservice utilisateurs (Node/Express + PostgreSQL)
├── frontend/           # Application React
├── docs/                # Diagrammes d'architecture
└── docker-compose.yml
```

## Variables d'environnement

Voir `.env.example` dans `recipes-service/` et `users-service/`.
