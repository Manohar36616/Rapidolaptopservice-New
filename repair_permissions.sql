-- COMPREHENSIVE PERMISSION REPAIR
-- Run this in Supabase SQL Editor

-- 1. Ensure the helper function exists and is correct
CREATE OR REPLACE FUNCTION public.has_role(
  user_id uuid,
  role_name text
) RETURNS boolean AS $$
DECLARE
  exists_role boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE public.user_roles.user_id = has_role.user_id
    AND public.user_roles.role = has_role.role_name
  ) INTO exists_role;
  RETURN exists_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Reset Bookings Table RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- 3. DROP existing insert policies to avoid conflicts
DROP POLICY IF EXISTS "Users can insert their own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can insert bookings" ON public.bookings;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.bookings;

-- 4. Create a unified INSERT policy
-- Allows insert if:
-- A) User is an Admin (can insert anything)
-- B) User is inserting for themselves (auth.uid() matches customer_id)
CREATE POLICY "Unified Insert Policy" ON public.bookings
FOR INSERT TO authenticated
WITH CHECK (
    public.has_role(auth.uid(), 'admin') OR
    customer_id = auth.uid()
);

-- 5. Ensure Select/Update policies exist for Admin
DROP POLICY IF EXISTS "Admins view all" ON public.bookings;
CREATE POLICY "Admins view all" ON public.bookings
FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR customer_id = auth.uid());

DROP POLICY IF EXISTS "Admins update all" ON public.bookings;
CREATE POLICY "Admins update all" ON public.bookings
FOR UPDATE TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR customer_id = auth.uid());

-- 6. Grant basic permissions to authenticated role (essential!)
GRANT ALL ON TABLE public.bookings TO authenticated;
GRANT ALL ON TABLE public.user_roles TO authenticated;
