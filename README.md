# FreshMix

Boutique en ligne de fruits et légumes frais, avec :
- **Salad Creator** et **Juice Lab** (configurateurs)
- la page pédagogique **« Une journée chez le primeur »** (vidéos, défis, badges)
- un espace client et un espace admin
- un site bilingue **français / arabe**

Projet de fin d'études — Licence 3.

## Technologies

| Partie       | Outils                                         |
|--------------|------------------------------------------------|
| Front-end    | React + Vite, Tailwind CSS, React Router       |
| Back-end     | Node.js + Express                              |
| Base données | MySQL (MariaDB via XAMPP), 27 tables + 5 vues  |

## Organisation des dossiers

```
freshmix/
├── frontend/   site web visible par l'utilisateur (React)
├── backend/    API qui lit et écrit dans la base (Express)
├── database/   script SQL de création de la base
├── docs/       diagrammes et rapport
└── README.md   ce fichier
```

## Lancer le projet

1. Démarrer **MySQL** dans le panneau XAMPP.
2. Importer la base (une seule fois), puis les mises à jour de la maquette, **dans cet ordre** :
   ```
   mysql -u root < database/freshmix_simple.sql
   mysql -u root --default-character-set=utf8mb4 freshmix < database/02_salade_maquette.sql
   mysql -u root --default-character-set=utf8mb4 freshmix < database/03_jus_maquette.sql
   mysql -u root --default-character-set=utf8mb4 freshmix < database/04_boutique_maquette.sql
   mysql -u root --default-character-set=utf8mb4 freshmix < database/05_comptes_demo.sql
   ```
   Comptes de démonstration (mot de passe `freshmix123`) : `sarra@example.com`, `youssef@example.com`, `admin@freshmix.tn` (admin).
3. Back-end :
   ```
   cd backend
   npm install
   npm run dev
   ```
4. Front-end (dans un deuxième terminal) :
   ```
   cd frontend
   npm install
   npm run dev
   ```

## Pages du site

| Adresse      | Page                                   | Fichier                         |
|--------------|----------------------------------------|---------------------------------|
| `/`          | Accueil                                | `pages/Home.jsx`                |
| `/salade`    | Créer ma salade (Salad Creator)        | `pages/SaladCreator.jsx`        |
| `/jus`       | Créer mon jus (Juice Lab)              | `pages/JuiceCreator.jsx`        |
| `/boutique`  | Le Marché Primeur                      | `pages/Shop.jsx`                |
| `/decouvrir` | Une journée chez le primeur            | `pages/Discover.jsx`            |
| `/panier`    | Panier & validation                    | `pages/Cart.jsx`                |
| `/connexion` | Connexion & inscription                | `pages/Login.jsx`               |
| `/mon-espace`| Espace client (connecté)               | `pages/Account.jsx`             |

## API (back-end, port 5000)

| Route                          | Rôle                                            |
|--------------------------------|-------------------------------------------------|
| `GET /api/health`              | test serveur + base                             |
| `GET /api/products`            | produits de la boutique                         |
| `GET /api/products/categories` | catégories (filtres de la boutique)             |
| `GET /api/products/producers`  | producteurs partenaires                         |
| `GET /api/ingredients`         | ingrédients salade et jus, avec allergènes      |
| `GET /api/recipes?type=juice`  | recettes suggérées et leurs ingrédients         |
| `POST /api/auth/register`      | créer un compte → { token, user }               |
| `POST /api/auth/login`         | se connecter → { token, user }                  |
| `GET /api/auth/me`             | utilisateur connecté (jeton JWT obligatoire)    |
