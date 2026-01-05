-- RESONANT ZODIAC - CRITICAL DB FIX
-- Run this in Supabase SQL Editor to fix "Permission Denied" and Schema issues.

-- 1. Add 'technician_id' column if it's missing (required for new assignment flow)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'bookings' AND column_name = 'technician_id') THEN
        ALTER TABLE public.bookings ADD COLUMN technician_id UUID REFERENCES auth.users(id);
    END IF;
END $$;

-- 2. Drop existing restrictive policies to avoid conflicts
DROP POLICY IF EXISTS "Admins update all bookings" ON public.bookings;
DROP POLICY IF EXISTS "Users update own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Technicians update assigned bookings" ON public.bookings;

-- 3. Re-create UPDATE policies with proper permissions
CREATE POLICY "Admins update all bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users update own bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Technicians update assigned bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (
  technician_id = auth.uid() 
  OR professional_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM public.technicians 
    WHERE id = bookings.technician_id 
    AND phone = (SELECT phone FROM public.user_profiles WHERE id = auth.uid())
  )
);

-- 4. Grant necessary permissions (just in case)
GRANT ALL ON public.bookings TO authenticated;
GRANT ALL ON public.technicians TO authenticated; -- Ensure technicians table is accessible
