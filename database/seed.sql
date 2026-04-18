/*
  Daily Fuel Tracker - Seed Guide

  Bu proje iki tip seed yaklaşimi kullanir:

  1) SQL tarafı:
     - tablo temizleme
     - manuel test verisi ekleme
     - hızlı kontrol sorguları

  2) Node seed script tarafı:
     - foods verisi: npm run seed:foods
     - blogs verisi: npm run seed:blogs

  Neden?
  - foods verisi büyük bir JSON veri kümesidir
  - blog içerikleri JSONB alanına yazılmaktadır
  - bu veri kümelerini script ile yönetmek daha temiz ve sürdürülebilirdir
*/


/*
  --------------------------------------------------
  RESET
  --------------------------------------------------
  Gerekirse kullanıcıya bağlı kayıtları temizler.
  Kullanırken sıralamayı bozma.
*/

TRUNCATE TABLE meals RESTART IDENTITY CASCADE;
TRUNCATE TABLE exercises RESTART IDENTITY CASCADE;
TRUNCATE TABLE water_logs RESTART IDENTITY CASCADE;

/*
  Not:
  foods ve blogs tabloları için ana seed yöntemi Node scriptleridir.
  İstersen aşağıdaki komutları terminalden çalıştır:

  npm run seed:foods
  npm run seed:blogs
*/


/*
  --------------------------------------------------
  MANUAL TEST USERS
  --------------------------------------------------
*/

INSERT INTO users (full_name, email, password_hash)
VALUES
(
  'Test User',
  'test@example.com',
  '$2b$10$abcdefghijklmnopqrstuvabcdefghijklmnopqrstuvabcdefghijkl'
)
ON CONFLICT (email) DO NOTHING;


/*
  --------------------------------------------------
  MANUAL TEST MEALS
  --------------------------------------------------
  Not:
  Bu blok yalnızca foods tablosu önceden seed edildiyse anlamlıdır.
*/

INSERT INTO meals (user_id, food_id, meal_type, consumed_at)
SELECT
  1,
  1,
  'Kahvaltı',
  '2026-04-17 09:00:00'
WHERE EXISTS (SELECT 1 FROM users WHERE id = 1)
  AND EXISTS (SELECT 1 FROM foods WHERE id = 1);


/*
  --------------------------------------------------
  MANUAL TEST EXERCISES
  --------------------------------------------------
*/

INSERT INTO exercises (
  user_id,
  name,
  category,
  duration_minutes,
  burned_calories,
  performed_at
)
SELECT
  1,
  'Yürüyüş',
  'Kardiyo',
  45,
  180,
  '2026-04-17 18:30:00'
WHERE EXISTS (SELECT 1 FROM users WHERE id = 1);


/*
  --------------------------------------------------
  MANUAL TEST WATER LOG
  --------------------------------------------------
*/

INSERT INTO water_logs (
  user_id,
  log_date,
  consumed_milliliter,
  target_milliliter
)
VALUES
(
  1,
  '2026-04-17',
  1200,
  2000
)
ON CONFLICT (user_id, log_date)
DO UPDATE SET
  consumed_milliliter = EXCLUDED.consumed_milliliter,
  target_milliliter = EXCLUDED.target_milliliter;


/*
  --------------------------------------------------
  VERIFY
  --------------------------------------------------
*/

SELECT COUNT(*) AS users_count FROM users;
SELECT COUNT(*) AS foods_count FROM foods;
SELECT COUNT(*) AS blogs_count FROM blogs;
SELECT COUNT(*) AS meals_count FROM meals;
SELECT COUNT(*) AS exercises_count FROM exercises;
SELECT COUNT(*) AS water_logs_count FROM water_logs;
