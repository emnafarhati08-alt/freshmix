-- =====================================================================
-- FreshMix : mise à jour pour la page "Créer mon jus"
-- À lancer APRÈS 02_salade_maquette.sql :
--   mysql -u root --default-character-set=utf8mb4 freshmix < database/03_jus_maquette.sql
-- Ce script peut être relancé sans danger (IF NOT EXISTS, INSERT IGNORE).
-- Les photos sont dans frontend/public/images/juice/
-- =====================================================================

SET NAMES utf8mb4;

-- 1) Nouvelles colonnes et nouveau type ------------------------------
--  - type 'booster' : gingembre, spiruline, chia... (seulement pour les jus)
--  - in_juice = 1   : l'ingrédient apparaît dans "Créer mon jus"
--  - color_hex      : couleur du jus (bouteille et barre "Équilibre du mix")
ALTER TABLE ingredients
  MODIFY ingredient_type ENUM('base','vegetable','fruit','protein','topping','sauce','booster') NOT NULL,
  ADD COLUMN IF NOT EXISTS in_juice  TINYINT(1) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS color_hex VARCHAR(7) NULL;

ALTER TABLE suggested_recipes
  ADD COLUMN IF NOT EXISTS image_url VARCHAR(255) NULL;

-- 2) Ingrédients existants utilisés aussi dans les jus ----------------
UPDATE ingredients SET in_juice = 1, color_hex = '#F28C28', name_fr = 'Orange sanguine', name_ar = 'برتقال دموي',
       image_url = '/images/juice/orange-sanguine.jpg' WHERE id = 15;
UPDATE ingredients SET in_juice = 1, color_hex = '#9BC53D', name_fr = 'Pomme Granny',    name_ar = 'تفاح أخضر',
       image_url = '/images/juice/pomme.jpg'           WHERE id = 16;
UPDATE ingredients SET in_juice = 1, color_hex = '#E63946', image_url = '/images/juice/fraise.jpg'  WHERE id = 17;
UPDATE ingredients SET in_juice = 1, color_hex = '#F4D35E', image_url = '/images/juice/banane.jpg'  WHERE id = 18;
UPDATE ingredients SET in_juice = 1, color_hex = '#EE7B30', image_url = '/images/juice/carotte.jpg' WHERE id = 19;
UPDATE ingredients SET in_juice = 1, color_hex = '#B5D99C'                                        WHERE id = 5;  -- concombre
UPDATE ingredients SET in_juice = 1, color_hex = '#4F7942'                                        WHERE id = 3;  -- épinards

-- 3) Nouveaux ingrédients de la maquette ------------------------------
-- (nutrition pour une portion de portion_g grammes ; prix indicatif)
INSERT IGNORE INTO ingredients
 (id, ingredient_type, name_fr, name_ar, image_url, price_per_portion, portion_g,
  calories, carbs_g, protein_g, fat_g, fibre_g, stock_portions, in_juice, color_hex) VALUES
 -- fruits
 (30,'fruit',  'Grenade de Testour', 'رمان تستور',      '/images/juice/grenade.jpg',        1.200,100, 83,18.7,1.7,1.2,4.0,150,1,'#B0203A'),
 (31,'fruit',  'Figue de Barbarie',  'هندي',            '/images/juice/figue-barbarie.jpg', 0.800,100, 41, 9.6,0.7,0.5,3.6,150,1,'#D6336C'),
 (32,'fruit',  'Mangue',             'مانجو',           '/images/juice/mangue.jpg',         1.500,100, 60,15.0,0.8,0.4,1.6,100,1,'#FFB627'),
 (33,'fruit',  'Kiwi',               'كيوي',            '/images/juice/kiwi.jpg',           1.000,100, 61,14.7,1.1,0.5,3.0,120,1,'#8DB600'),
 (34,'fruit',  'Ananas',             'أناناس',          '/images/juice/ananas.jpg',         1.300,100, 50,13.1,0.5,0.1,1.4,100,1,'#FFD23F'),
 (35,'fruit',  'Citron',             'ليمون',           '/images/juice/citron.jpg',         0.400, 50, 15, 4.7,0.6,0.2,1.4,200,1,'#FFF275'),
 -- légumes et boosters
 (36,'vegetable','Betterave',        'شمندر',           '/images/juice/betterave.jpg',      0.500, 80, 34, 7.6,1.3,0.1,2.2,150,1,'#8E1B4A'),
 (37,'booster','Gingembre râpé',     'زنجبيل مبشور',    '/images/juice/gingembre.jpg',      0.500, 10,  8, 1.8,0.2,0.1,0.2,200,1,'#E9C46A'),
 (38,'booster','Spiruline bio',      'سبيرولينا',       '/images/juice/spiruline.jpg',      1.500,  5, 15, 1.2,2.9,0.4,0.2,100,1,'#1B5E20'),
 (39,'booster','Graines de chia',    'بذور الشيا',      '/images/juice/chia.jpg',           0.800, 10, 49, 4.2,1.7,3.1,3.4,100,1,'#CFC6B8'),
 (40,'booster','Fleur d''oranger',   'ماء الزهر',       '/images/juice/fleur-oranger.jpg',  0.600, 10,  1, 0.2,0.0,0.0,0.0,100,1,'#FDF6E3'),
 (41,'booster','Curcuma',            'كركم',            '/images/juice/curcuma.jpg',        0.600,  5, 16, 3.3,0.5,0.2,1.1,100,1,'#F4A300'),
 (42,'booster','Menthe poivrée',     'نعناع',           '/images/juice/menthe.jpg',         0.300, 10,  7, 1.5,0.4,0.1,0.8,200,1,'#52B788');

-- 4) Recettes de jus populaires ----------------------------------------
-- Pour un jus, "quantity" = le POURCENTAGE de la bouteille (le total fait 100).
UPDATE suggested_recipes SET image_url = '/images/juice/recette-gariguette.jpg' WHERE id = 1;
DELETE FROM suggested_recipe_items WHERE recipe_id = 1;
INSERT INTO suggested_recipe_items (recipe_id, ingredient_id, quantity) VALUES (1,15,50),(1,19,30),(1,16,20);

INSERT IGNORE INTO suggested_recipes (id, recipe_type, name_fr, name_ar, description_fr, description_ar, image_url) VALUES
 (3,'juice','Le Bouclier Vert','الدرع الأخضر','Pomme Granny, concombre, épinards et menthe.','تفاح أخضر، خيار، سبانخ ونعناع.','/images/juice/recette-bouclier-vert.jpg'),
 (4,'juice','Gourmandise Fraise','حلاوة الفراولة','Fraise, banane et orange sanguine.','فراولة، موز وبرتقال دموي.','/images/juice/recette-gariguette.jpg'),
 (5,'juice','Soleil Levant','شمس الصباح','Ananas, citron, curcuma et gingembre.','أناناس، ليمون، كركم وزنجبيل.','/images/juice/recette-soleil-levant.jpg');

INSERT IGNORE INTO suggested_recipe_items (recipe_id, ingredient_id, quantity) VALUES
 (3,16,40),(3,5,30),(3,3,20),(3,42,10),
 (4,17,40),(4,18,30),(4,15,30),
 (5,34,50),(5,35,20),(5,41,10),(5,37,20);

-- La betterave est réservée aux jus (sa photo est une bouteille) : type 'booster'
UPDATE ingredients SET ingredient_type = 'booster' WHERE id = 36;
