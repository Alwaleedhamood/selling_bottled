-- Update categories to 3 main types + add product_subtype column
-- Run this in Supabase SQL Editor if you already ran the old schema/seed

ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_ar TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS icon TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS product_subtype TEXT;

-- Update existing categories to new structure
UPDATE categories SET
  name = 'Water',
  name_ar = 'ماء',
  slug = 'water',
  description = 'Still, mineral, sparkling, and gallon water',
  icon = 'Droplets'
WHERE id = '11111111-1111-1111-1111-111111111101';

UPDATE categories SET
  name = 'Soft Drinks',
  name_ar = 'مشروبات غازية',
  slug = 'soft-drinks',
  description = 'Carbonated soft drinks and sodas',
  icon = 'GlassWater'
WHERE id = '11111111-1111-1111-1111-111111111102';

UPDATE categories SET
  name = 'Juices',
  name_ar = 'عصائر',
  slug = 'juices',
  description = 'Fresh fruit juices and nectar',
  icon = 'Citrus'
WHERE id = '11111111-1111-1111-1111-111111111103';

-- Remove old 4th category if exists (gallon was merged into Water)
DELETE FROM categories WHERE id = '11111111-1111-1111-1111-111111111104';

-- Re-map products that used old gallon category to Water
UPDATE products SET category_id = '11111111-1111-1111-1111-111111111101', product_subtype = 'gallon'
WHERE category_id = '11111111-1111-1111-1111-111111111104';

-- Re-map mineral products to Water + mineral subtype
UPDATE products SET category_id = '11111111-1111-1111-1111-111111111101', product_subtype = 'mineral'
WHERE category_id = '11111111-1111-1111-1111-111111111103'
  AND slug IN ('tanuf-mineral-500ml', 'tanuf-mineral-1-5l');

-- Still water products
UPDATE products SET product_subtype = 'still'
WHERE category_id = '11111111-1111-1111-1111-111111111101'
  AND product_subtype IS NULL
  AND slug NOT LIKE '%sparkling%'
  AND slug NOT LIKE '%gallon%'
  AND slug NOT LIKE '%10l%'
  AND bottle_size_ml < 10000;

UPDATE products SET product_subtype = 'sparkling'
WHERE slug = 'oman-oasis-sparkling-330ml';

-- Insert new categories if starting fresh (won't duplicate)
INSERT INTO categories (id, name, name_ar, slug, description, icon) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Water', 'ماء', 'water', 'Still, mineral, sparkling, and gallon water', 'Droplets'),
  ('11111111-1111-1111-1111-111111111102', 'Soft Drinks', 'مشروبات غازية', 'soft-drinks', 'Carbonated soft drinks and sodas', 'GlassWater'),
  ('11111111-1111-1111-1111-111111111103', 'Juices', 'عصائر', 'juices', 'Fresh fruit juices and nectar', 'Citrus')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  name_ar = EXCLUDED.name_ar,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  icon = EXCLUDED.icon;
