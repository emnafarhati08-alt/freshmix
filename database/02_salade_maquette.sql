-- =====================================================================
-- FreshMix : mise à jour pour la page "Créer ma salade"
-- À lancer APRÈS freshmix_simple.sql :
--   mysql -u root --default-character-set=utf8mb4 freshmix < database/02_salade_maquette.sql
--
-- 1) relie les photos de la maquette Figma aux ingrédients qui existent déjà
-- 2) ajoute les ingrédients de la maquette qui manquaient
-- Les photos sont dans frontend/public/images/ingredients/
-- =====================================================================

SET NAMES utf8mb4;

-- Nouvel allergène pour le tofu
INSERT IGNORE INTO allergens (id, name_fr, name_ar) VALUES (7, 'Soja', 'صويا');

-- 1) Photos des ingrédients existants
UPDATE ingredients SET image_url = '/images/ingredients/laitue.jpg'               WHERE id = 1;
UPDATE ingredients SET image_url = '/images/ingredients/roquette.jpg'             WHERE id = 2;
UPDATE ingredients SET image_url = '/images/ingredients/epinards.jpg'             WHERE id = 3;
UPDATE ingredients SET image_url = '/images/ingredients/tomates.jpg'              WHERE id = 4;
UPDATE ingredients SET image_url = '/images/ingredients/concombre.jpg'            WHERE id = 5;
UPDATE ingredients SET image_url = '/images/ingredients/mais.jpg'                 WHERE id = 6;
UPDATE ingredients SET image_url = '/images/ingredients/avocat.jpg'               WHERE id = 7;
UPDATE ingredients SET image_url = '/images/ingredients/poulet.jpg'               WHERE id = 9;
UPDATE ingredients SET image_url = '/images/ingredients/vinaigrette-moutarde.jpg' WHERE id = 13;

-- 2) Ingrédients de la maquette qui n'étaient pas dans la base
--    (prix en DT pour une portion, valeurs nutritionnelles pour une portion)
INSERT IGNORE INTO ingredients
 (id, ingredient_type, name_fr, name_ar, image_url, price_per_portion, portion_g,
  calories, carbs_g, protein_g, fat_g, fibre_g, stock_portions) VALUES
 (20,'base',     'Quinoa tiède',              'كينوا دافئة',                  '/images/ingredients/quinoa.jpg',         1.200, 80, 140, 24.0, 5.0, 2.2, 2.2, 120),
 (21,'vegetable','Poivrons marinés',          'فلفل متبّل',                    '/images/ingredients/poivrons.jpg',       0.700, 60,  45,  4.0, 0.6, 3.0, 1.2, 150),
 (22,'vegetable','Chou rouge râpé',           'ملفوف أحمر مبشور',              '/images/ingredients/chou-rouge.jpg',     0.500, 60,  28,  4.4, 0.9, 0.1, 1.3, 150),
 (23,'protein',  'Saumon fumé',               'سلمون مدخّن',                   '/images/ingredients/saumon.jpg',         3.500, 80, 140,  0.0,22.0, 5.5, 0.0,  80),
 (24,'protein',  'Tofu mariné',               'توفو متبّل',                    '/images/ingredients/tofu.jpg',           1.800,100, 120,  3.0,14.0, 7.0, 1.0, 100),
 (25,'topping',  'Graines de courge',         'بذور اليقطين',                  '/images/ingredients/graines-courge.jpg', 0.800, 15,  84,  1.6, 4.5, 7.0, 0.9, 100),
 (26,'topping',  'Noix torréfiées',           'جوز محمّص',                     '/images/ingredients/noix.jpg',           0.900, 15,  98,  2.0, 2.3, 9.8, 1.0, 100),
 (27,'sauce',    'Crème avocat & citron vert','كريمة الأفوكادو والليمون الأخضر','/images/ingredients/creme-avocat.jpg',   0.600, 30,  60,  2.0, 0.5, 5.5, 1.5, 200);

-- Allergènes des nouveaux ingrédients
INSERT IGNORE INTO ingredient_allergens (ingredient_id, allergen_id) VALUES
 (23, 2),  -- saumon → poisson
 (24, 7),  -- tofu → soja
 (26, 5);  -- noix → fruits à coque

-- Correction d'encodage : le "à" de "Fruits à coque" était mal enregistré
UPDATE allergens SET name_fr = 'Fruits à coque' WHERE id = 5;
