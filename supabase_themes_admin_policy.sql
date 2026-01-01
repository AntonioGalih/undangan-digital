-- ============================================
-- POLICY UNTUK ADMIN MENGELOLA THEMES
-- ============================================

-- Tambahkan policy untuk admin mengelola themes
DROP POLICY IF EXISTS "Admins can manage all themes" ON public.themes;

CREATE POLICY "Admins can manage all themes" ON public.themes 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles 
    WHERE id = auth.uid() 
    AND role = 'super_admin'
  )
);
