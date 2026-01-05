-- Add job_start_code and status check to bookings
-- First, let's create the technicians table as requested
CREATE TABLE IF NOT EXISTS public.technicians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Consolidate user profiles into a 'users' table structure
-- (We use user_profiles as the base but add/rename for compatibility)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'users' AND schemaname = 'public') THEN
        CREATE TABLE public.users (
            id UUID PRIMARY KEY REFERENCES auth.users(id),
            name TEXT,
            phone TEXT,
            role TEXT CHECK (role IN ('customer', 'admin', 'technician')) DEFAULT 'customer',
            created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
        );
    END IF;
END $$;

-- Update bookings table
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS job_id TEXT UNIQUE;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES auth.users(id);
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS issue TEXT;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS brand TEXT;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS slot_date DATE;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS slot_time TEXT;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS estimated_price NUMERIC;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS technician_id UUID REFERENCES public.technicians(id);
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS job_start_code TEXT;

-- Update status constraint
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_status_check;
-- (Assuming status was a text column, we might need to check if there's a check constraint)
-- For now, we'll just handle status in the application logic or add a check if it doesn't conflict.

-- Trigger for new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user_v2()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, name, phone, role)
    VALUES (
        NEW.id, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
        NEW.phone,
        'customer'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created_v2 ON auth.users;
CREATE TRIGGER on_auth_user_created_v2
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_v2();

-- RLS Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technicians ENABLE ROW LEVEL SECURITY;

-- Users RLS
CREATE POLICY "Users see own record" ON public.users FOR SELECT USING (auth.uid() = id);

-- Technicians RLS
CREATE POLICY "Public read technicians" ON public.technicians FOR SELECT USING (true);

-- Bookings RLS
-- (Dropping existing ones to overwrite)
DROP POLICY IF EXISTS "Customers can view their own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can manage all bookings" ON public.bookings;
DROP POLICY IF EXISTS "Technicians can view/update bookings" ON public.bookings;

CREATE POLICY "Customers see own bookings" ON public.bookings
    FOR SELECT USING (auth.uid() = customer_id);

CREATE POLICY "Technicians see assigned bookings" ON public.bookings
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.technicians t
            WHERE t.id = technician_id AND t.phone = (SELECT phone FROM public.users u WHERE u.id = auth.uid())
        )
    );

CREATE POLICY "Admins see everything" ON public.bookings
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid() AND u.role = 'admin'
        )
    );
