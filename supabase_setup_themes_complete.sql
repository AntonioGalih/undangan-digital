-- ============================================
-- SETUP LENGKAP FITUR TEMA
-- Script ini menggabungkan semua setup yang diperlukan
-- ============================================

-- 1. Pastikan Extension Aktif
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Pastikan Tabel Themes Ada
CREATE TABLE IF NOT EXISTS public.themes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  category TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Setup RLS untuk Themes
ALTER TABLE public.themes ENABLE ROW LEVEL SECURITY;

-- Hapus policy lama jika ada
DROP POLICY IF EXISTS "Public can view active themes" ON public.themes;
DROP POLICY IF EXISTS "Admins can manage all themes" ON public.themes;

-- Policy untuk public melihat tema aktif
CREATE POLICY "Public can view active themes" 
ON public.themes FOR SELECT 
USING (is_active = TRUE);

-- Policy untuk admin mengelola semua tema
CREATE POLICY "Admins can manage all themes" 
ON public.themes FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles 
    WHERE id = auth.uid() 
    AND role = 'super_admin'
  )
);

-- 4. Insert Tema Default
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

-- 5. Setup Storage Bucket untuk Theme Thumbnails
INSERT INTO storage.buckets (id, name, public)
VALUES ('theme-thumbnails', 'theme-thumbnails', true)
ON CONFLICT (id) DO NOTHING;

-- 6. Setup Storage Policies
DROP POLICY IF EXISTS "Public can view theme thumbnails" ON storage.objects;
CREATE POLICY "Public can view theme thumbnails"
ON storage.objects FOR SELECT
USING (bucket_id = 'theme-thumbnails');

DROP POLICY IF EXISTS "Admins can upload theme thumbnails" ON storage.objects;
CREATE POLICY "Admins can upload theme thumbnails"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'theme-thumbnails' 
  AND EXISTS (
    SELECT 1 FROM public.user_profiles 
    WHERE id = auth.uid() 
    AND role = 'super_admin'
  )
);

DROP POLICY IF EXISTS "Admins can update theme thumbnails" ON storage.objects;
CREATE POLICY "Admins can update theme thumbnails"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'theme-thumbnails' 
  AND EXISTS (
    SELECT 1 FROM public.user_profiles 
    WHERE id = auth.uid() 
    AND role = 'super_admin'
  )
);

DROP POLICY IF EXISTS "Admins can delete theme thumbnails" ON storage.objects;
CREATE POLICY "Admins can delete theme thumbnails"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'theme-thumbnails' 
  AND EXISTS (
    SELECT 1 FROM public.user_profiles 
    WHERE id = auth.uid() 
    AND role = 'super_admin'
  )
);

-- 7. Verifikasi Setup
SELECT 'Setup completed successfully!' as status;
SELECT COUNT(*) as total_themes FROM public.themes;
