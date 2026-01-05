-- FIX: Ensure technicians can always see their bookings even if user_roles is out of sync
-- This policy uses the email from the authenticated user to verify they are an active technician

-- First, let's see current policies (informative)
-- SELECT * FROM pg_policies WHERE tablename = 'bookings';

-- Drop the restrictive/narrow policy if it exists to replace with a more robust one
-- DROP POLICY IF EXISTS "Technicians can view/update bookings" ON public.bookings;

CREATE POLICY "Technicians access via email" ON public.bookings
    FOR ALL 
    TO authenticated
    USING (
        technician_id::text IN (
            SELECT id::text FROM public.technicians 
            WHERE email = auth.jwt() ->> 'email' 
            AND (active = true OR is_active = true)
        )
        OR 
        professional_id::text IN (
            SELECT id::text FROM public.technicians 
            WHERE email = auth.jwt() ->> 'email'
        )
    )
    WITH CHECK (
        technician_id::text IN (
            SELECT id::text FROM public.technicians 
            WHERE email = auth.jwt() ->> 'email'
        )
    );

-- Also ensure the technicians table itself is readable by the owner
CREATE POLICY "Technicians can view own profile" ON public.technicians
    FOR SELECT
    TO authenticated
    USING (email = auth.jwt() ->> 'email');

GRANT SELECT, UPDATE ON public.bookings TO authenticated;
GRANT SELECT ON public.technicians TO authenticated;
