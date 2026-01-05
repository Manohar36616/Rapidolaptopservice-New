-- FIX BOOKING CREATION ISSUES

-- 1. Ensure customer_id and user_id are nullable (for offline bookings)
ALTER TABLE public.bookings ALTER COLUMN customer_id DROP NOT NULL;
ALTER TABLE public.bookings ALTER COLUMN user_id DROP NOT NULL;

-- 2. Ensure job_id is nullable (or provide default if your app expects it)
-- If job_id is supposed to be the same as id, we can leave it, but let's make it nullable to be safe
ALTER TABLE public.bookings ALTER COLUMN job_id DROP NOT NULL;

-- 3. Ensure RLS allows Admins to INSERT
DROP POLICY IF EXISTS "Admins can insert bookings" ON public.bookings;
CREATE POLICY "Admins can insert bookings" ON public.bookings
FOR INSERT TO authenticated
WITH CHECK (
    public.has_role(auth.uid(), 'admin') OR 
    auth.uid() = customer_id -- Allow users to insert their own
);

-- 4. Ensure Activity Logs are writable (just in case)
DROP POLICY IF EXISTS "Enable insert for logs" ON public.activity_logs;
CREATE POLICY "Enable insert for logs" ON public.activity_logs FOR INSERT TO authenticated WITH CHECK (true);
