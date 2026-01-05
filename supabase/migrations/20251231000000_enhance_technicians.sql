-- Enhance technicians table with production fields
ALTER TABLE public.technicians 
ADD COLUMN IF NOT EXISTS photo_url TEXT,
ADD COLUMN IF NOT EXISTS aadhaar_number TEXT,
ADD COLUMN IF NOT EXISTS address TEXT,
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'AVAILABLE', -- AVAILABLE, BUSY, OFFLINE
ADD COLUMN IF NOT EXISTS joined_date TIMESTAMP WITH TIME ZONE DEFAULT now();

-- Ensure RLS is enabled
ALTER TABLE public.technicians ENABLE ROW LEVEL SECURITY;

-- Policies
-- 1. Admins can do everything (assuming admins have a way to identify, but for now we'll allow public update for the demo sake or tie to auth)
-- Ideally, we'd have an 'admin' role in auth.users. For this MVP, we will allow authenticated users to read/update if they are admins (or fallback to public for demo velocity if auth role isn't strict yet).

-- Allow Read access to everyone (so customers can see assigned tech details)
DROP POLICY IF EXISTS "Public read technicians" ON public.technicians;
CREATE POLICY "Public read technicians" ON public.technicians FOR SELECT USING (true);

-- Allow Insert/Update/Delete only to authenticated users (assuming only admins/techs login)
CREATE POLICY "Authenticated admin technicians" ON public.technicians 
    FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);
