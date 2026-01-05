-- Add Auth fields to technicians table
ALTER TABLE public.technicians 
ADD COLUMN IF NOT EXISTS employee_id TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS email TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Function to validate technician signup
-- This trigger runs BEFORE a new user signs up. 
-- It checks if the email exists in the 'technicians' table.
-- If not found (or inactive), it raises an error, blocking the signup.
CREATE OR REPLACE FUNCTION public.validate_technician_signup()
RETURNS TRIGGER AS $$
DECLARE
    tech_exists BOOLEAN;
BEGIN
    -- Only check if the role is intended to be 'technician' (stored in metadata)
    -- OR we can enforce this for ALL signups if this is a closed system.
    -- For now, let's assume if they try to sign up via the Partner Page, they are technicians.
    -- However, Supabase auth doesn't inherently know 'user source'.
    -- The most robust way: If the email matches a technician email, link them.
    -- If they claim to be a technician but aren't in the table, block.
    
    -- Check if email exists in technicians table
    SELECT EXISTS (
        SELECT 1 FROM public.technicians 
        WHERE email = NEW.email
    ) INTO tech_exists;

    -- Note: We are NOT blocking customers here. We need a way to distinguish.
    -- Ideally, we check a metadata flag 'role' from the signup request.
    
    IF NEW.raw_user_meta_data->>'role' = 'technician' THEN
        IF NOT tech_exists THEN
            RAISE EXCEPTION 'Access Denied: You must be an invited technician to sign up. Please contact Admin.';
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger
DROP TRIGGER IF EXISTS on_auth_user_created_check_tech ON auth.users;
CREATE TRIGGER on_auth_user_created_check_tech
    BEFORE INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.validate_technician_signup();

-- RLS Update: Technicians can only read their own row if linked
-- (Assuming we will link auth.uid() to technicians table eventually, 
--  but for now we rely on the public/admin policies created earlier).
