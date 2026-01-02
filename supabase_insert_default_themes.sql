-- ============================================
-- INSERT DEFAULT THEMES
-- Script untuk menambahkan tema default ke database
-- ============================================

-- Insert tema default jika belum ada
INSERT INTO public.themes (id, name, description, thumbnail_url, category, is_active)
VALUES 
  ('1', 'Elegant Gold', 'Tema elegan dengan aksen emas yang mewah, cocok untuk pernikahan formal dan berkelas.', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop', 'elegant', true),
  ('2', 'Garden Romance', 'Tema romantis dengan nuansa taman bunga yang segar dan natural.', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop', 'floral', true)
ON CONFLICT (id) DO UPDATE 
SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  category = EXCLUDED.category,
  is_active = EXCLUDED.is_active,
  updated_at = NOW();
