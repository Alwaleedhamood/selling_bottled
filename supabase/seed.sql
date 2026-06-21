-- Seed data for AquaOman — single company, water only
-- Safe to re-run: skips rows that already exist (ON CONFLICT DO NOTHING)

INSERT INTO categories (id, name, name_ar, slug, description, icon) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Water', 'ماء', 'water', 'ماء حال ومعدني وغازي وجالون', 'Droplets')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  name_ar = EXCLUDED.name_ar,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  icon = EXCLUDED.icon;

INSERT INTO companies (id, name, slug, description, logo_url, website) VALUES
  ('22222222-2222-2222-2222-222222222201', 'AquaOman', 'aquaoman', 'شركة AquaOman للمياه المعبأة في سلطنة عُمان.', '/images/brands/aquaoman.svg', NULL)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  logo_url = EXCLUDED.logo_url;

INSERT INTO products (id, company_id, category_id, product_subtype, name, slug, description, image_url, bottle_size_ml, price, compare_at_price, stock, is_featured, is_on_offer, offer_label, delivery_areas) VALUES
  ('33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'still', 'AquaOman Still Water 330ml', 'aquaoman-still-330ml', 'زجاجة 330 مل — مثالية للمدرسة والتنقل.', 'https://images.unsplash.com/photo-1600573472591-ee6d8d8a243a?w=600&h=600&fit=crop', 330, 0.120, NULL, 1000, FALSE, FALSE, NULL, ARRAY['Muscat', 'Seeb', 'Muttrah', 'Bausher', 'Sohar', 'Salalah']),
  ('33333333-3333-3333-3333-333333333302', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'still', 'AquaOman Still Water 500ml', 'aquaoman-still-500ml', 'ماء حال منعش — عبوة 12 زجاجة.', 'https://images.unsplash.com/photo-1548839140-29a7492991a9?w=600&h=600&fit=crop', 500, 1.250, NULL, 500, TRUE, FALSE, NULL, ARRAY['Muscat', 'Seeb', 'Muttrah', 'Bausher', 'Al Amerat', 'Sohar', 'Salalah']),
  ('33333333-3333-3333-3333-333333333303', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'still', 'AquaOman Still Water 1.5L', 'aquaoman-still-1-5l', 'عبوة عائلية للمنزل والمكتب.', 'https://images.unsplash.com/photo-1560023900-9298d43345fd?w=600&h=600&fit=crop', 1500, 0.450, 0.550, 800, TRUE, TRUE, 'Save 18%', ARRAY['Muscat', 'Seeb', 'Muttrah', 'Bausher', 'Al Amerat', 'Sohar', 'Nizwa', 'Salalah']),
  ('33333333-3333-3333-3333-333333333308', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'gallon', 'AquaOman 19L Gallon', 'aquaoman-gallon-19l', 'جالون 19 لتر للمنزل والمكتب.', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop', 19000, 1.500, NULL, 200, TRUE, FALSE, NULL, ARRAY['Muscat', 'Seeb', 'Muttrah', 'Bausher', 'Al Amerat'])
ON CONFLICT (id) DO NOTHING;
