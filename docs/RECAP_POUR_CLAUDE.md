# FreshMix : récapitulatif pour reprendre le travail

## Qui je suis et comment m'aider
- Étudiant en Licence 3. FreshMix est mon projet de fin d'études.
- Je suis débutant : je connais les bases de React (composants, props, useState, useEffect), mais **pas Node.js**.
- Explique en **français**, simplement, avec des commandes à copier-coller (une phrase pour dire ce que fait chaque commande).
- Code **simple et commenté en français**, sans TypeScript et sans pattern avancé.
- Avance **une étape à la fois** et attends mon « ok » avant de passer à la suivante.
- Si une commande échoue, demande-moi le message d'erreur complet.
- Pour l'instant, on prépare seulement l'environnement. **On ne commence pas encore les pages du site.**

## Le projet
FreshMix est une boutique en ligne de fruits et légumes frais. Elle contiendra :
- deux configurateurs : **Salad Creator** et **Juice Lab** ;
- une page pédagogique **« Une journée chez le primeur »** (vidéos, défis, badges) ;
- un espace client et un espace admin ;
- une version **bilingue français / arabe**.

## Mon environnement (Windows 11, VS Code)
- Node.js v24.11.1, npm 11.6.2, Git 2.53.0.
- Base de données : **XAMPP**, donc en réalité **MariaDB 10.4.32** et non MySQL 8. Le script SQL s'importe sans erreur et les 5 vues fonctionnent.
- `C:\xampp\mysql\bin` est ajouté au PATH, donc la commande `mysql` marche dans le terminal.
- phpMyAdmin : http://localhost/phpmyadmin
- Postman est installé.
- Extensions VS Code installées : ESLint, Prettier, Tailwind CSS IntelliSense, ES7 React snippets, DotENV, MySQL client.

## Étapes terminées (1 à 5 sur 8)

### Étape 1 : outils installés ✅

### Étape 2 : base de données ✅
- `database/freshmix_simple.sql` est importé : la base `freshmix` contient **27 tables + 5 vues** (v_creation_totals, v_daily_sales, v_indicators, v_low_stock, v_top_products).
- Données d'exemple : 3 users, 8 products, 3 categories, 19 ingredients, 1 order, etc.
- Un utilisateur MySQL dédié a été créé : **`freshmix_user`** (accès à la base `freshmix` seulement). Son mot de passe est dans `backend/.env`.
- Incident réparé : des tables système de MariaDB étaient corrompues (« error 176 wrong checksum »). Elles ont été réparées avec `REPAIR TABLE`, et une sauvegarde est dans `C:\xampp\mysql\backup_tables_systeme_2026-11-13`. Pour éviter que ça recommence, toujours cliquer sur « Stop » MySQL dans XAMPP avant d'éteindre le PC.
- Colonnes de `products` : id, category_id, producer_id, name_fr, name_ar, description_fr, description_ar, price DECIMAL(10,3), unit ENUM('kg','piece','bunch'), origin, image_url, stock_quantity, low_stock_threshold, is_imperfect, calories, carbs_g, protein_g, fat_g, fibre_g, vitamin_c_mg, is_active, created_at.

### Étape 3 : structure du projet ✅
```
C:\Users\ASUS\freshmix\
├── frontend/   React + Vite
├── backend/    Node.js + Express
├── database/   freshmix_simple.sql
├── docs/       diagrammes, rapport (et ce fichier)
└── README.md
```

### Étape 4 : back-end Express ✅ (port 5000)
- Le projet utilise `"type": "module"`, donc la syntaxe `import` / `export`, comme en React.
- Paquets : express 5, mysql2, cors, dotenv, bcrypt, jsonwebtoken. nodemon est en dépendance de développement.
- Scripts : `npm run dev` (nodemon) et `npm start`.
- `.env` contient : PORT, DB_HOST=127.0.0.1, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET, JWT_EXPIRES_IN, CLIENT_URL=http://localhost:5173. Il existe aussi un `.env.example`, et `backend/.gitignore` ignore `node_modules/` et `.env`.
```
backend/src/
├── server.js     → import 'dotenv/config' en premier, puis app.listen
├── app.js        → cors, express.json, GET /api/health, /api/products, 404
├── db.js         → pool mysql2/promise (utf8mb4, decimalNumbers: true → les prix sont des nombres)
├── routes/productRoutes.js
├── controllers/productController.js  → SELECT id, name_fr, name_ar, price, unit, origin
│                                        FROM products WHERE is_active = 1
└── middleware/errorHandler.js        → notFound (404)
```
- Testé : `/api/health` renvoie `{"status":"ok","database":"connectée"}` et `/api/products` renvoie les 8 produits. Testé aussi avec Postman (code 200).

### Étape 5 : front-end React ✅ (port 5173)
- Vite 8, React 19, Tailwind CSS v4 (plugin `@tailwindcss/vite`, sans fichier tailwind.config), react-router-dom 7, lucide-react.
- Charte graphique dans `src/index.css`, via `@theme` :
  `fm-deep #234E38`, `fm-leaf #5B914C`, `fm-pale #CFE2C3`, `fm-lemon #F6D54B`, `fm-orange #EB8F3F`, `fm-cream #FAF6E8`
  → elles s'utilisent comme classes : `bg-fm-deep`, `text-fm-leaf`, etc.
- Proxy Vite : `/api` est transmis à `http://localhost:5000`, donc pas de problème de CORS.
- `index.html` : `lang="fr" dir="ltr"`, titre « FreshMix ».
```
frontend/src/
├── components/  context/  data/  lang/   (vides, avec .gitkeep)
├── pages/TestProducts.jsx   → page de test : affiche les produits venant de MySQL
├── services/api.js          → request(path) + getProducts()
├── App.jsx                  → BrowserRouter, route "/" → TestProducts
├── main.jsx
└── index.css
```
- Testé : la page répond en 200 et les 8 produits arrivent par le proxy.

## Comment lancer le projet
1. XAMPP : démarrer **MySQL**.
2. Terminal 1 : `cd C:\Users\ASUS\freshmix\backend` puis `npm run dev`
3. Terminal 2 : `cd C:\Users\ASUS\freshmix\frontend` puis `npm run dev`, et ouvrir http://localhost:5173

## Étapes restantes

### Étape 6 : bilingue (prochaine étape)
- Bascule FR / AR avec `dir="rtl"` sur `<html>`, en version simple : un Context React + des fichiers de traduction dans `src/lang/`, sans bibliothèque compliquée.
- Police qui gère l'arabe : **Cairo** (ou Tajawal), via Google Fonts.

### Étape 7 : Git et GitHub
- `git init` à la racine `freshmix/`, avec un `.gitignore` global (node_modules, .env, dist).
- Premier commit, puis envoi sur GitHub.
- M'expliquer en 5 lignes comment sauvegarder mon travail chaque jour.

### Étape 8 : vérification finale
- Une checklist : base importée, back-end lancé, front-end lancé, produits affichés dans React.
- Les 5 erreurs fréquentes et leurs solutions : port déjà utilisé, CORS, mot de passe MySQL refusé, module introuvable, fichier .env non lu.

## Mise à jour du 27/11/2026 : les pages de la maquette Figma sont construites
- Maquette : `C:\Users\ASUS\Downloads\figma.pdf` (p.2 Accueil, p.3 Salade, p.5 Jus, p.6 Panier, p.7 Boutique, p.8 Découvrir).
- Pages faites : `/salade`, `/jus`, `/panier`, `/boutique`, `/decouvrir` (FR + AR). Reste : `/mon-espace` (connexion client) et l'espace admin.
- Panier partagé : `src/context/CartContext.jsx` (sauvegardé dans localStorage). « Valider la commande » affiche une confirmation
  mais n'écrit PAS encore dans la table `orders` : à faire avec la connexion client (JWT).
- Prix salade = 1,000 DT (bol) + price_per_portion de chaque ingrédient. Prix jus = prix du format (330 ml 6,500 / 500 ml 8,900) + consigne 0,500.
- Scripts SQL à lancer après `freshmix_simple.sql` : `02_salade_maquette.sql`, `03_jus_maquette.sql`, `04_boutique_maquette.sql`
  (nouvelles colonnes : ingredients.in_juice, ingredients.color_hex, type 'booster', products.badge_fr/ar, products.portion_options).
- Photos extraites de la maquette : `frontend/public/images/{ingredients,juice,shop,extras,discover}/`.
- Connexion faite (27/11) : `/connexion` (Login.jsx) + `/mon-espace` (Account.jsx, version simple). Back-end : `/api/auth/register|login|me`,
  middleware `requireAuth` (backend/src/middleware/auth.js), jeton JWT gardé dans localStorage ('token'), `AuthContext.jsx`.
  Comptes démo (script 05_comptes_demo.sql) : mot de passe `freshmix123`. Prochaine étape : enregistrer les commandes (POST /api/orders protégé).
