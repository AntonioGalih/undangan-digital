-- ============================================
-- SETUP STORAGE BUCKET UNTUK THEME THUMBNAILS
-- ============================================

-- Buat bucket untuk theme thumbnails jika belum ada
INSERT INTO storage.buckets (id, name, public)
VALUES ('theme-thumbnails', 'theme-thumbnails', true)
ON CONFLICT (id) DO NOTHING;

-- Policy untuk public dapat melihat gambar
DROP POLICY IF EXISTS "Public can view theme thumbnails" ON storage.objects;
CREATE POLICY "Public can view theme thumbnails"
ON storage.objects FOR SELECT
USING (bucket_id = 'theme-thumbnails');

-- Policy untuk admin dapat upload gambar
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

-- Policy untuk admin dapat update gambar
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

-- Policy untuk admin dapat delete gambar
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
