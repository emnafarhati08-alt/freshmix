-- =====================================================================
-- FreshMix : mise à jour pour la page "Boutique" (Le Marché Primeur)
-- À lancer APRÈS 03_jus_maquette.sql :
--   mysql -u root --default-character-set=utf8mb4 freshmix < database/04_boutique_maquette.sql
-- Peut être relancé sans danger. Photos : frontend/public/images/shop/
-- =====================================================================

SET NAMES utf8mb4;

-- 1) Nouvelles colonnes des produits ------------------------------------
--  - badge_fr / badge_ar : petite étiquette sur la photo ("Bio", "Coup de cœur")
--  - portion_options     : les quantités proposées, séparées par des virgules
--                          (en kg pour unit='kg', en nombre pour 'piece' et 'bunch')
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS badge_fr        VARCHAR(40) NULL,
  ADD COLUMN IF NOT EXISTS badge_ar        VARCHAR(40) NULL,
  ADD COLUMN IF NOT EXISTS portion_options VARCHAR(40) NOT NULL DEFAULT '1';

-- 2) Catégories de la maquette ------------------------------------------
INSERT IGNORE INTO categories (id, slug, name_fr, name_ar) VALUES
 (4, 'agrumes',          'Agrumes du Cap Bon',          'قوارص الوطن القبلي'),
 (5, 'fruits-rouges',    'Grenades & fruits rouges',    'رمان وغلال حمراء'),
 (6, 'legumes-salades',  'Légumes croquants & salades', 'خضر مقرمشة وسلطات'),
 (7, 'racines-aromates', 'Racines & aromates bio',      'جذور وأعشاب عطرية');

-- 3) Producteurs (carte de traçabilité) ---------------------------------
UPDATE producers SET name = 'Famille Ben Salem',    region = 'Testour' WHERE id = 1;
UPDATE producers SET name = 'Ferme de Ras Jebel',   region = 'Bizerte' WHERE id = 2;
UPDATE producers SET name = 'Domaine d''Alia',      region = 'Cap Bon (Soliman)' WHERE id = 3;
INSERT IGNORE INTO producers (id, name, region, description_fr, description_ar) VALUES
 (4, 'Coopérative El-Falah', 'Mornag', 'Carottes des sables et légumes racines.', 'جزر رملي وخضر جذرية.');

-- 4) Les anciens produits d'exemple (sans photo) sont masqués ----------
--    (on ne les supprime pas : la commande d'exemple les utilise)
UPDATE products SET is_active = 0 WHERE id IN (1, 2, 4, 6, 7, 8);

-- 5) Les 8 produits de la maquette --------------------------------------
-- Les produits 3 (Oranges) et 5 (Carottes) deviennent ceux de la maquette.
UPDATE products SET category_id = 4, producer_id = 3, name_fr = 'Maltaise & Sanguine', name_ar = 'برتقال مالطي ودموي',
  description_fr = 'Jus abondant, équilibre acide-doux parfait.', description_ar = 'عصير وفير وتوازن مثالي بين الحموضة والحلاوة.',
  price = 2.800, unit = 'kg', origin = 'Cap Bon', image_url = '/images/shop/maltaise.jpg',
  badge_fr = 'Coup de cœur', badge_ar = 'المفضّل', portion_options = '1,2,5', is_active = 1
WHERE id = 3;
UPDATE products SET category_id = 7, producer_id = 4, name_fr = 'Carottes des Sables', name_ar = 'جزر رملي',
  description_fr = 'Ultra-croquantes, terres légères de Mornag.', description_ar = 'مقرمشة جدًا، من أراضي مرناق الخفيفة.',
  price = 1.600, unit = 'bunch', origin = 'Mornag', image_url = '/images/shop/carottes.jpg',
  badge_fr = 'Fanes fraîches', badge_ar = 'أوراق طازجة', portion_options = '1,2', is_active = 1
WHERE id = 5;

INSERT IGNORE INTO products
 (id, category_id, producer_id, name_fr, name_ar, description_fr, description_ar, price, unit, origin, image_url,
  stock_quantity, low_stock_threshold, badge_fr, badge_ar, portion_options) VALUES
 (9,  5, 1, 'Grenade de Testour', 'رمان تستور', 'Grains croquants sans pépins, très doux.', 'حبّات مقرمشة بدون بذور، حلوة جدًا.',
      4.200, 'kg', 'Testour', '/images/shop/grenade.jpg', 80, 10, 'Bio', 'بيو', '0.5,1,2'),
 (10, 7, 4, 'Gingembre frais', 'زنجبيل طازج', 'Racines fraîches parfumées, boost vitalité.', 'جذور طازجة معطّرة، طاقة وحيوية.',
      22.000, 'kg', 'Mornag', '/images/shop/gingembre.jpg', 30, 5, 'Énergie', 'طاقة', '0.25,0.5'),
 (11, 6, 2, 'Épinards & Roquette', 'سبانخ وجرجير', 'Feuilles tendres, lavées à l''eau de source.', 'أوراق طريّة مغسولة بماء العين.',
      1.200, 'piece', 'Bizerte', '/images/shop/epinards-roquette.jpg', 60, 10, 'Croquant', 'مقرمش', '1,2,3'),
 (12, 6, 3, 'Avocat Hass local', 'أفوكادو محلي', 'Chair onctueuse prête à déguster.', 'لبّ كريمي جاهز للأكل.',
      3.800, 'piece', 'Grombalia', '/images/shop/avocat.jpg', 50, 10, 'Mûr à point', 'ناضج', '1,2,4'),
 (13, 4, 3, 'Citron Beldi parfumé', 'ليمون بلدي', 'Non traité après récolte, zeste parfumé.', 'غير معالج بعد القطف، قشرة معطّرة.',
      2.200, 'kg', 'Nabeul', '/images/shop/citron-beldi.jpg', 70, 10, 'Zeste fin', 'قشرة رقيقة', '0.5,1'),
 (14, 7, 1, 'Menthe & Coriandre', 'نعناع وقصبر', 'Arrosées à l''eau de source, coupées à l''aube.', 'مسقيّة بماء العين ومقطوفة فجرًا.',
      0.600, 'bunch', 'Testour', '/images/shop/menthe-coriandre.jpg', 100, 15, 'Fraîcheur', 'انتعاش', '1,2,3');
