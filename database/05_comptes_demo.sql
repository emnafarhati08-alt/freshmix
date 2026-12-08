-- =====================================================================
-- FreshMix : mots de passe des 3 comptes d'exemple (pour la démo)
--   mysql -u root --default-character-set=utf8mb4 freshmix < database/05_comptes_demo.sql
-- Mot de passe des 3 comptes : freshmix123
--   admin@freshmix.tn (admin), sarra@example.com, youssef@example.com
-- Le hash a été calculé avec bcrypt (10 tours) : le mot de passe n'est jamais stocké en clair.
-- =====================================================================
UPDATE users SET password_hash = '$2b$10$3rVR1uCvNEyF4HdVDUu1feBQVbB8eovkBq1Z6kWEXBUMuCTHwGbq6' WHERE id IN (1, 2, 3);
