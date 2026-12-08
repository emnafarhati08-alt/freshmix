-- =====================================================================
--  FreshMix - Base de données SIMPLIFIÉE (MySQL 8.0.16+)
--  27 tables, pensée pour un projet de fin d'études (Licence 3)
--
--  Choix de simplification par rapport à la première version :
--   - le panier est gardé côté React (il est enregistré dans la base
--     seulement quand le client valide sa commande)
--   - rôles : simple colonne users.role ('customer' / 'admin')
--   - nutrition directement dans la table products
--   - paiement et statut de livraison directement dans orders
--   - sous-titres des vidéos dans la table videos
--   - paniers anti-gaspi = produits de la catégorie "anti-gaspi"
--
--  Sections :
--    1. Utilisateurs        2. Catalogue         3. Salad Creator / Juice Lab
--    4. Commandes           5. Paniers de saison 6. Multimédia
--    7. Stock (admin)       8. Vues (statistiques)   9. Données d'exemple
-- =====================================================================

DROP DATABASE IF EXISTS freshmix;
CREATE DATABASE freshmix CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE freshmix;

SET FOREIGN_KEY_CHECKS = 0;

-- =====================================================================
-- 1. UTILISATEURS
-- =====================================================================

CREATE TABLE users (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name         VARCHAR(80)  NOT NULL,
  last_name          VARCHAR(80)  NOT NULL,
  email              VARCHAR(190) NOT NULL,
  password_hash      VARCHAR(255) NOT NULL,          -- mot de passe haché (bcrypt), jamais en clair
  phone              VARCHAR(30)  NULL,
  role               ENUM('customer','admin') NOT NULL DEFAULT 'customer',
  preferred_language ENUM('fr','ar') NOT NULL DEFAULT 'fr',
  loyalty_points     INT UNSIGNED NOT NULL DEFAULT 0,
  is_active          TINYINT(1)   NOT NULL DEFAULT 1,
  created_at         TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE addresses (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT UNSIGNED NOT NULL,
  label       VARCHAR(60)  NULL,                     -- "Maison", "Travail"
  street      VARCHAR(255) NOT NULL,
  city        VARCHAR(100) NOT NULL,
  postal_code VARCHAR(15)  NULL,
  is_default  TINYINT(1)   NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  CONSTRAINT fk_addresses_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 2. CATALOGUE (BOUTIQUE)
-- =====================================================================

CREATE TABLE categories (
  id        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug      VARCHAR(80)  NOT NULL,
  name_fr   VARCHAR(100) NOT NULL,
  name_ar   VARCHAR(100) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE producers (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name           VARCHAR(150) NOT NULL,
  region         VARCHAR(100) NULL,
  description_fr TEXT NULL,
  description_ar TEXT NULL,
  photo_url      VARCHAR(255) NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE products (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  category_id         INT UNSIGNED NOT NULL,
  producer_id         INT UNSIGNED NULL,
  name_fr             VARCHAR(150) NOT NULL,
  name_ar             VARCHAR(150) NULL,
  description_fr      TEXT NULL,
  description_ar      TEXT NULL,
  price               DECIMAL(10,3) NOT NULL,        -- en dinars (3 décimales)
  unit                ENUM('kg','piece','bunch') NOT NULL DEFAULT 'kg',
  origin              VARCHAR(100) NULL,
  image_url           VARCHAR(255) NULL,
  stock_quantity      DECIMAL(10,2) NOT NULL DEFAULT 0,
  low_stock_threshold DECIMAL(10,2) NOT NULL DEFAULT 5,
  is_imperfect        TINYINT(1) NOT NULL DEFAULT 0, -- fruits/légumes "moches" à prix réduit
  -- valeurs nutritionnelles pour 100 g
  calories            DECIMAL(7,2) NOT NULL DEFAULT 0,
  carbs_g             DECIMAL(7,2) NOT NULL DEFAULT 0,
  protein_g           DECIMAL(7,2) NOT NULL DEFAULT 0,
  fat_g               DECIMAL(7,2) NOT NULL DEFAULT 0,
  fibre_g             DECIMAL(7,2) NOT NULL DEFAULT 0,
  vitamin_c_mg        DECIMAL(7,2) NOT NULL DEFAULT 0,
  is_active           TINYINT(1) NOT NULL DEFAULT 1, -- 0 = masqué (on ne supprime jamais)
  created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_category (category_id),
  CONSTRAINT chk_products_price CHECK (price >= 0),
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id),
  CONSTRAINT fk_products_producer FOREIGN KEY (producer_id) REFERENCES producers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE product_seasons (                       -- calendrier des saisons
  product_id INT UNSIGNED NOT NULL,
  month      TINYINT UNSIGNED NOT NULL,              -- 1 à 12
  PRIMARY KEY (product_id, month),
  CONSTRAINT chk_ps_month CHECK (month BETWEEN 1 AND 12),
  CONSTRAINT fk_ps_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE allergens (
  id      INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name_fr VARCHAR(80) NOT NULL,
  name_ar VARCHAR(80) NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE product_allergens (
  product_id  INT UNSIGNED NOT NULL,
  allergen_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (product_id, allergen_id),
  CONSTRAINT fk_pa_product  FOREIGN KEY (product_id)  REFERENCES products(id)  ON DELETE CASCADE,
  CONSTRAINT fk_pa_allergen FOREIGN KEY (allergen_id) REFERENCES allergens(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 3. SALAD CREATOR ET JUICE LAB
-- =====================================================================

CREATE TABLE ingredients (
  id                INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ingredient_type   ENUM('base','vegetable','fruit','protein','topping','sauce') NOT NULL,
  name_fr           VARCHAR(100) NOT NULL,
  name_ar           VARCHAR(100) NULL,
  image_url         VARCHAR(255) NULL,
  price_per_portion DECIMAL(8,3) NOT NULL,
  portion_g         SMALLINT UNSIGNED NOT NULL DEFAULT 50,
  -- valeurs nutritionnelles pour une portion
  calories          DECIMAL(7,2) NOT NULL DEFAULT 0,
  carbs_g           DECIMAL(7,2) NOT NULL DEFAULT 0,
  protein_g         DECIMAL(7,2) NOT NULL DEFAULT 0,
  fat_g             DECIMAL(7,2) NOT NULL DEFAULT 0,
  fibre_g           DECIMAL(7,2) NOT NULL DEFAULT 0,
  stock_portions    INT UNSIGNED NOT NULL DEFAULT 0,
  is_active         TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  KEY idx_ingredients_type (ingredient_type),
  CONSTRAINT chk_ingredients_price CHECK (price_per_portion >= 0)
) ENGINE=InnoDB;

CREATE TABLE ingredient_allergens (
  ingredient_id INT UNSIGNED NOT NULL,
  allergen_id   INT UNSIGNED NOT NULL,
  PRIMARY KEY (ingredient_id, allergen_id),
  CONSTRAINT fk_ia_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE,
  CONSTRAINT fk_ia_allergen   FOREIGN KEY (allergen_id)   REFERENCES allergens(id)   ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE creations (                             -- une salade ou un jus composé par un client
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id        INT UNSIGNED NOT NULL,
  creation_type  ENUM('salad','juice') NOT NULL,
  name           VARCHAR(120) NOT NULL,
  glass_size     ENUM('S','M','L') NULL,             -- seulement pour les jus
  total_price    DECIMAL(10,3) NOT NULL DEFAULT 0,
  total_calories DECIMAL(9,2)  NOT NULL DEFAULT 0,
  is_favorite    TINYINT(1)    NOT NULL DEFAULT 0,
  created_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_creations_user (user_id),
  CONSTRAINT fk_creations_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE creation_items (                        -- les ingrédients d'une création
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  creation_id   INT UNSIGNED NOT NULL,
  ingredient_id INT UNSIGNED NOT NULL,
  quantity      DECIMAL(6,2) NOT NULL DEFAULT 1,     -- nombre de portions
  PRIMARY KEY (id),
  UNIQUE KEY uq_creation_ingredient (creation_id, ingredient_id),
  CONSTRAINT chk_ci_quantity CHECK (quantity > 0),
  CONSTRAINT fk_ci_creation   FOREIGN KEY (creation_id)   REFERENCES creations(id)   ON DELETE CASCADE,
  CONSTRAINT fk_ci_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
) ENGINE=InnoDB;

CREATE TABLE suggested_recipes (                     -- suggestions facultatives
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  recipe_type    ENUM('salad','juice') NOT NULL,
  name_fr        VARCHAR(120) NOT NULL,
  name_ar        VARCHAR(120) NULL,
  description_fr TEXT NULL,
  description_ar TEXT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE suggested_recipe_items (
  recipe_id     INT UNSIGNED NOT NULL,
  ingredient_id INT UNSIGNED NOT NULL,
  quantity      DECIMAL(6,2) NOT NULL DEFAULT 1,
  PRIMARY KEY (recipe_id, ingredient_id),
  CONSTRAINT fk_sri_recipe     FOREIGN KEY (recipe_id)     REFERENCES suggested_recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_sri_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
) ENGINE=InnoDB;

-- =====================================================================
-- 4. COMMANDES
-- =====================================================================

CREATE TABLE orders (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id         INT UNSIGNED NOT NULL,
  status          ENUM('pending','confirmed','preparing','ready','delivered','picked_up','cancelled')
                  NOT NULL DEFAULT 'pending',
  delivery_mode   ENUM('delivery','pickup') NOT NULL,
  address_id      INT UNSIGNED NULL,                 -- obligatoire si livraison
  pickup_time     DATETIME NULL,                     -- obligatoire si retrait
  subtotal        DECIMAL(10,3) NOT NULL DEFAULT 0,
  delivery_fee    DECIMAL(8,3)  NOT NULL DEFAULT 0,
  total           DECIMAL(10,3) NOT NULL DEFAULT 0,
  payment_method  ENUM('cash','card') NOT NULL DEFAULT 'cash',
  payment_status  ENUM('pending','paid') NOT NULL DEFAULT 'pending',
  note            VARCHAR(500) NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_orders_user (user_id),
  KEY idx_orders_status (status),
  CONSTRAINT chk_orders_mode CHECK (
    (delivery_mode = 'delivery' AND address_id IS NOT NULL) OR
    (delivery_mode = 'pickup'   AND pickup_time IS NOT NULL)),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id)    REFERENCES users(id),
  CONSTRAINT fk_orders_addr FOREIGN KEY (address_id) REFERENCES addresses(id)
) ENGINE=InnoDB;

-- Le nom et le prix sont copiés au moment de l'achat :
-- si le prix change plus tard, les anciennes commandes ne changent pas.
CREATE TABLE order_items (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id    INT UNSIGNED NOT NULL,
  item_type   ENUM('product','creation') NOT NULL,
  product_id  INT UNSIGNED NULL,
  creation_id INT UNSIGNED NULL,
  item_name   VARCHAR(150) NOT NULL,
  unit_price  DECIMAL(10,3) NOT NULL,
  quantity    DECIMAL(8,2)  NOT NULL,
  line_total  DECIMAL(12,3) GENERATED ALWAYS AS (unit_price * quantity) STORED,
  PRIMARY KEY (id),
  KEY idx_order_items_order (order_id),
  CONSTRAINT chk_oi_one_target CHECK ((product_id IS NOT NULL) + (creation_id IS NOT NULL) = 1),
  CONSTRAINT chk_oi_quantity   CHECK (quantity > 0),
  CONSTRAINT fk_oi_order    FOREIGN KEY (order_id)    REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_oi_product  FOREIGN KEY (product_id)  REFERENCES products(id),
  CONSTRAINT fk_oi_creation FOREIGN KEY (creation_id) REFERENCES creations(id)
) ENGINE=InnoDB;

-- =====================================================================
-- 5. PANIERS DE SAISON (abonnement hebdomadaire)
-- =====================================================================

CREATE TABLE seasonal_baskets (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  week_start DATE NOT NULL,
  name_fr    VARCHAR(120) NOT NULL,
  name_ar    VARCHAR(120) NULL,
  price      DECIMAL(10,3) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_basket_week (week_start)
) ENGINE=InnoDB;

CREATE TABLE seasonal_basket_items (
  basket_id  INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  quantity   DECIMAL(6,2) NOT NULL DEFAULT 1,
  PRIMARY KEY (basket_id, product_id),
  CONSTRAINT fk_sbi_basket  FOREIGN KEY (basket_id)  REFERENCES seasonal_baskets(id) ON DELETE CASCADE,
  CONSTRAINT fk_sbi_product FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB;

CREATE TABLE subscriptions (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id       INT UNSIGNED NOT NULL,
  delivery_mode ENUM('delivery','pickup') NOT NULL DEFAULT 'pickup',
  status        ENUM('active','paused','cancelled') NOT NULL DEFAULT 'active',
  started_at    DATE NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_subs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 6. MULTIMÉDIA : "UNE JOURNÉE CHEZ LE PRIMEUR"
-- =====================================================================

CREATE TABLE timeline_steps (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  hour_of_day    TINYINT UNSIGNED NOT NULL,          -- 5, 7, 9, 11, 14, 17
  period         ENUM('morning','afternoon') NOT NULL,
  title_fr       VARCHAR(100) NOT NULL,
  title_ar       VARCHAR(100) NULL,
  description_fr TEXT NULL,
  description_ar TEXT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_timeline_hour (hour_of_day)
) ENGINE=InnoDB;

CREATE TABLE videos (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  step_id          INT UNSIGNED NOT NULL,
  file_url         VARCHAR(255) NOT NULL,
  subtitles_fr_url VARCHAR(255) NULL,                -- fichier .vtt
  subtitles_ar_url VARCHAR(255) NULL,
  duration_seconds SMALLINT UNSIGNED NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_videos_step FOREIGN KEY (step_id) REFERENCES timeline_steps(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE badges (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code           VARCHAR(50) NOT NULL,
  name_fr        VARCHAR(100) NOT NULL,
  name_ar        VARCHAR(100) NULL,
  description_fr VARCHAR(255) NULL,
  description_ar VARCHAR(255) NULL,
  icon_url       VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_badges_code (code)
) ENGINE=InnoDB;

CREATE TABLE challenges (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  step_id       INT UNSIGNED NOT NULL,
  question_fr   VARCHAR(400) NOT NULL,
  question_ar   VARCHAR(400) NULL,
  points_reward SMALLINT UNSIGNED NOT NULL DEFAULT 10,
  badge_id      INT UNSIGNED NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_challenges_step  FOREIGN KEY (step_id)  REFERENCES timeline_steps(id) ON DELETE CASCADE,
  CONSTRAINT fk_challenges_badge FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE challenge_options (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  challenge_id INT UNSIGNED NOT NULL,
  text_fr      VARCHAR(255) NOT NULL,
  text_ar      VARCHAR(255) NULL,
  is_correct   TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  CONSTRAINT fk_co_challenge FOREIGN KEY (challenge_id) REFERENCES challenges(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE user_challenge_attempts (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id            INT UNSIGNED NOT NULL,
  challenge_id       INT UNSIGNED NOT NULL,
  selected_option_id INT UNSIGNED NULL,
  is_success         TINYINT(1) NOT NULL DEFAULT 0,
  attempted_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_uca_user      FOREIGN KEY (user_id)            REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_uca_challenge FOREIGN KEY (challenge_id)       REFERENCES challenges(id) ON DELETE CASCADE,
  CONSTRAINT fk_uca_option    FOREIGN KEY (selected_option_id) REFERENCES challenge_options(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE user_badges (
  user_id   INT UNSIGNED NOT NULL,
  badge_id  INT UNSIGNED NOT NULL,
  earned_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, badge_id),
  CONSTRAINT fk_ub_user  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
  CONSTRAINT fk_ub_badge FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 7. STOCK (espace admin)
-- =====================================================================

CREATE TABLE stock_movements (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id      INT UNSIGNED NOT NULL,
  quantity_change DECIMAL(10,2) NOT NULL,            -- négatif quand le stock diminue
  reason          ENUM('delivery','sale','waste','correction') NOT NULL,
  admin_id        INT UNSIGNED NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_sm_product FOREIGN KEY (product_id) REFERENCES products(id),
  CONSTRAINT fk_sm_admin   FOREIGN KEY (admin_id)   REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- 8. VUES (calculs prêts à l'emploi pour l'espace admin)
-- =====================================================================

-- Prix et calories d'une création, calculés à partir de ses ingrédients
CREATE VIEW v_creation_totals AS
SELECT c.id AS creation_id, c.name, c.creation_type,
       SUM(i.price_per_portion * ci.quantity) AS total_price,
       SUM(i.calories * ci.quantity)          AS total_calories
FROM creations c
JOIN creation_items ci ON ci.creation_id = c.id
JOIN ingredients i     ON i.id = ci.ingredient_id
GROUP BY c.id, c.name, c.creation_type;

-- Ventes par jour
CREATE VIEW v_daily_sales AS
SELECT DATE(created_at) AS sales_date,
       COUNT(*)         AS orders_count,
       SUM(total)       AS revenue,
       AVG(total)       AS average_basket
FROM orders
WHERE status <> 'cancelled'
GROUP BY DATE(created_at);

-- Produits les plus vendus
CREATE VIEW v_top_products AS
SELECT p.id, p.name_fr, SUM(oi.quantity) AS units_sold, SUM(oi.line_total) AS revenue
FROM order_items oi
JOIN products p ON p.id = oi.product_id
JOIN orders o   ON o.id = oi.order_id AND o.status <> 'cancelled'
GROUP BY p.id, p.name_fr
ORDER BY units_sold DESC;

-- Produits et ingrédients bientôt épuisés
CREATE VIEW v_low_stock AS
SELECT 'product' AS item_kind, id, name_fr, stock_quantity AS stock
FROM products WHERE is_active = 1 AND stock_quantity <= low_stock_threshold
UNION ALL
SELECT 'ingredient', id, name_fr, stock_portions
FROM ingredients WHERE is_active = 1 AND stock_portions <= 20;

-- Les indicateurs de réussite de la présentation (slide 18), en une ligne
CREATE VIEW v_indicators AS
SELECT
  (SELECT COUNT(*) FROM creations)                                  AS creations_count,
  (SELECT COUNT(*) FROM orders WHERE status <> 'cancelled')         AS orders_count,
  (SELECT AVG(total) FROM orders WHERE status <> 'cancelled')       AS average_basket,
  (SELECT COUNT(*) FROM subscriptions WHERE status = 'active')      AS active_subscriptions,
  (SELECT COUNT(*) FROM creations WHERE is_favorite = 1)            AS favorite_recipes,
  (SELECT COUNT(*) FROM (SELECT user_id FROM orders
                         GROUP BY user_id HAVING COUNT(*) > 1) r)   AS returning_customers,
  (SELECT COUNT(DISTINCT user_id, challenge_id)
     FROM user_challenge_attempts WHERE is_success = 1)             AS challenges_completed,
  (SELECT COUNT(*) FROM user_badges)                                AS badges_earned;

-- =====================================================================
-- 9. DONNÉES D'EXEMPLE (pour tester)
-- =====================================================================

-- Les mots de passe sont des PLACEHOLDERS : le back-end doit créer de vrais hash bcrypt
INSERT INTO users (id, first_name, last_name, email, password_hash, phone, role, preferred_language) VALUES
 (1,'Admin','FreshMix','admin@freshmix.tn','CHANGE_ME_HASH','+21600000000','admin','fr'),
 (2,'Sarra','Ben Ali','sarra@example.com','CHANGE_ME_HASH','+21611111111','customer','fr'),
 (3,'Youssef','Trabelsi','youssef@example.com','CHANGE_ME_HASH','+21622222222','customer','ar');

INSERT INTO addresses (user_id, label, street, city, postal_code, is_default) VALUES
 (2,'Maison','12 Rue de la Liberté','Tunis','1000',1),
 (3,'Maison','5 Avenue Habib Bourguiba','Ariana','2080',1);

INSERT INTO categories (id, slug, name_fr, name_ar) VALUES
 (1,'fruits','Fruits','فواكه'),
 (2,'legumes','Légumes','خضر'),
 (3,'anti-gaspi','Paniers anti-gaspi','سلال مكافحة الهدر');

INSERT INTO producers (id, name, region, description_fr, description_ar) VALUES
 (1,'Ferme Ben Salah','Nabeul','Maraîchage de saison, cultivé en plein champ.','زراعة موسمية في الحقول المفتوحة.'),
 (2,'Domaine El Amel','Bizerte','Fruits rouges et petits fruits.','فواكه حمراء وثمار صغيرة.'),
 (3,'Coopérative du Cap Bon','Cap Bon','Agrumes et fruits à pépins.','حمضيات وفواكه ذات بذور.');

-- Valeurs nutritionnelles approximatives pour 100 g
INSERT INTO products
 (id, category_id, producer_id, name_fr, name_ar, price, unit, origin, stock_quantity, low_stock_threshold, is_imperfect,
  calories, carbs_g, protein_g, fat_g, fibre_g, vitamin_c_mg) VALUES
 (1,2,1,'Tomates','طماطم',2.500,'kg','Nabeul',120,15,0, 18,3.9,0.9,0.2,1.2,13.7),
 (2,1,2,'Fraises','فراولة',7.000,'kg','Bizerte',40,8,0, 32,7.7,0.7,0.3,2.0,58.8),
 (3,1,3,'Oranges','برتقال',2.000,'kg','Cap Bon',200,20,0, 47,11.8,0.9,0.1,2.4,53.2),
 (4,1,3,'Pommes','تفاح',4.500,'kg','Sidi Bouzid',90,15,0, 52,13.8,0.3,0.2,2.4,4.6),
 (5,2,1,'Carottes','جزر',1.800,'kg','Nabeul',110,15,0, 41,9.6,0.9,0.2,2.8,5.9),
 (6,2,1,'Concombres','خيار',2.200,'kg','Nabeul',70,10,0, 15,3.6,0.7,0.1,0.5,2.8),
 (7,2,1,'Tomates imparfaites','طماطم غير مثالية',1.500,'kg','Nabeul',30,5,1, 18,3.9,0.9,0.2,1.2,13.7),
 (8,3,1,'Panier anti-gaspi du soir','سلة مكافحة الهدر المسائية',6.000,'piece','Nabeul',10,2,1, 0,0,0,0,0,0);

INSERT INTO product_seasons (product_id, month) VALUES
 (1,5),(1,6),(1,7),(1,8),(1,9),
 (2,3),(2,4),(2,5),
 (3,11),(3,12),(3,1),(3,2),(3,3),
 (4,9),(4,10),(4,11),(4,12),
 (5,10),(5,11),(5,12),(5,1),(5,2),(5,3),(5,4),
 (6,4),(6,5),(6,6),(6,7),(6,8),(6,9),
 (7,5),(7,6),(7,7),(7,8),(7,9);

INSERT INTO allergens (id, name_fr, name_ar) VALUES
 (1,'Œufs','بيض'),(2,'Poisson','سمك'),(3,'Moutarde','خردل'),
 (4,'Sésame','سمسم'),(5,'Fruits à coque','مكسرات'),(6,'Lait','حليب');

INSERT INTO ingredients
 (id, ingredient_type, name_fr, name_ar, price_per_portion, portion_g, calories, carbs_g, protein_g, fat_g, fibre_g, stock_portions) VALUES
 (1,'base','Laitue','خس',0.800,60,9,1.8,0.8,0.1,1.0,200),
 (2,'base','Roquette','جرجير',1.000,40,10,1.5,1.0,0.3,0.6,150),
 (3,'base','Épinards','سبانخ',1.000,50,12,1.8,1.4,0.2,1.1,150),
 (4,'vegetable','Tomates','طماطم',0.600,60,11,2.3,0.5,0.1,0.7,300),
 (5,'vegetable','Concombre','خيار',0.500,50,8,1.8,0.3,0.1,0.3,300),
 (6,'vegetable','Maïs','ذرة',0.700,40,35,7.5,1.2,0.4,1.1,200),
 (7,'vegetable','Avocat','أفوكادو',1.800,50,80,4.3,1.0,7.3,3.4,100),
 (8,'protein','Œuf dur','بيض مسلوق',1.000,50,78,0.6,6.3,5.3,0,150),
 (9,'protein','Poulet grillé','دجاج مشوي',2.500,80,132,0,24.8,2.9,0,120),
 (10,'protein','Thon','تونة',2.200,60,70,0,16.0,0.5,0,150),
 (11,'topping','Amandes','لوز',1.000,15,87,3.3,3.2,7.5,1.9,100),
 (12,'topping','Graines de sésame','سمسم',0.500,8,46,1.9,1.4,4.0,0.9,100),
 (13,'sauce','Vinaigrette moutarde','صلصة الخردل',0.400,20,60,1.2,0.2,6.0,0.1,300),
 (14,'sauce','Huile d''olive et citron','زيت زيتون وليمون',0.400,15,115,0.3,0,12.5,0,300),
 (15,'fruit','Orange','برتقال',0.700,150,70,17.7,1.4,0.2,3.6,300),
 (16,'fruit','Pomme','تفاح',0.700,150,78,20.7,0.5,0.3,3.6,300),
 (17,'fruit','Fraise','فراولة',1.200,100,32,7.7,0.7,0.3,2.0,150),
 (18,'fruit','Banane','موز',0.600,120,107,27.5,1.3,0.4,3.1,200),
 (19,'vegetable','Carotte','جزر',0.500,80,33,7.7,0.7,0.2,2.2,250);

INSERT INTO ingredient_allergens (ingredient_id, allergen_id) VALUES (8,1),(10,2),(13,3),(12,4),(11,5);

INSERT INTO suggested_recipes (id, recipe_type, name_fr, name_ar, description_fr) VALUES
 (1,'juice','Boost Vitamine','دفعة فيتامين','Orange, carotte et pomme pour faire le plein d''énergie.'),
 (2,'salad','Salade Protéinée','سلطة بروتينية','Laitue, tomates, œuf, poulet et vinaigrette moutarde.');

INSERT INTO suggested_recipe_items (recipe_id, ingredient_id, quantity) VALUES
 (1,15,2),(1,19,1),(1,16,1),
 (2,1,1),(2,4,1),(2,8,1),(2,9,1),(2,13,1);

-- Une création, une commande et un abonnement d'exemple
INSERT INTO creations (id, user_id, creation_type, name, glass_size, total_price, total_calories, is_favorite) VALUES
 (1,2,'juice','Mon jus du matin','M',2.600,251.00,1);
INSERT INTO creation_items (creation_id, ingredient_id, quantity) VALUES (1,15,2),(1,19,1),(1,16,1);

INSERT INTO orders (id, user_id, status, delivery_mode, address_id, subtotal, delivery_fee, total, payment_method) VALUES
 (1,2,'confirmed','delivery',1,11.400,4.000,15.400,'cash');
INSERT INTO order_items (order_id, item_type, product_id, creation_id, item_name, unit_price, quantity) VALUES
 (1,'product',2,NULL,'Fraises',7.000,0.5),
 (1,'creation',NULL,1,'Mon jus du matin',2.600,1),
 (1,'product',5,NULL,'Carottes',1.800,3);

INSERT INTO seasonal_baskets (week_start, name_fr, name_ar, price) VALUES
 (DATE_SUB(CURRENT_DATE, INTERVAL WEEKDAY(CURRENT_DATE) DAY),'Panier de saison','سلة الموسم',18.000);
INSERT INTO seasonal_basket_items (basket_id, product_id, quantity) VALUES (1,3,2),(1,4,1),(1,5,1);
INSERT INTO subscriptions (user_id, delivery_mode, status, started_at) VALUES (2,'pickup','active',CURRENT_DATE);

-- Multimédia
INSERT INTO timeline_steps (hour_of_day, period, title_fr, title_ar, description_fr) VALUES
 (5,'morning','Au marché','في السوق','Choisir les produits auprès des producteurs.'),
 (7,'morning','Contrôle','المراقبة','Trier les fruits et vérifier leur qualité.'),
 (9,'morning','Étalage','العرض','Organiser les produits et afficher les prix.'),
 (11,'afternoon','Préparation','التحضير','Préparer les ingrédients pour les salades et les jus.'),
 (14,'afternoon','Commandes','الطلبات','Préparer les paniers, les livraisons et les retraits.'),
 (17,'afternoon','Anti-gaspi','مكافحة الهدر','Transformer les invendus en paniers à prix réduit.');

INSERT INTO badges (id, code, name_fr, name_ar, description_fr) VALUES
 (1,'fresh_eye','Œil de primeur','عين الخبير','A repéré le fruit abîmé.'),
 (2,'market_pro','Pro du marché','محترف السوق','A choisi le cageot le plus frais.'),
 (3,'anti_waste','Anti-gaspi','مناهض الهدر','A terminé le défi anti-gaspillage.');

INSERT INTO challenges (id, step_id, question_fr, question_ar, points_reward, badge_id) VALUES
 (1,2,'Quel fruit faut-il écarter de l''étal ?','أي فاكهة يجب إبعادها عن العرض؟',10,1);
INSERT INTO challenge_options (challenge_id, text_fr, text_ar, is_correct) VALUES
 (1,'Une pomme ferme et brillante','تفاحة صلبة ولامعة',0),
 (1,'Une pomme avec des taches molles','تفاحة بها بقع طرية',1),
 (1,'Une orange à peau lisse','برتقالة ملساء',0);

INSERT INTO stock_movements (product_id, quantity_change, reason, admin_id) VALUES
 (1,150,'delivery',1),(1,-5,'waste',1),(2,-2,'sale',1);

-- =====================================================================
-- Requêtes utiles pour tester
-- =====================================================================
--   SELECT * FROM v_creation_totals;
--   SELECT * FROM v_indicators;
--   SELECT p.name_fr FROM products p JOIN product_seasons s ON s.product_id = p.id
--     WHERE s.month = MONTH(CURRENT_DATE);
