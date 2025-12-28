-- Create or Replace FUNCTION to handle new user with Admin check
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    assigned_role TEXT;
BEGIN
    -- Check if email matches the admin email
    IF NEW.email = 'manohar.msbi2018@gmail.com' THEN
        assigned_role := 'admin';
    ELSE
        assigned_role := 'customer';
    END IF;

    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, assigned_role);
    
    INSERT INTO public.loyalty_points (user_id, points)
    VALUES (NEW.id, 0);
    
    INSERT INTO public.user_profiles (id, full_name, phone_number, avatar_url)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'), NULL, NULL);

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Also try to update the user if they already exist (in case signup succeeded before this migration)
DO $$
BEGIN
    -- This block attempts to find the user in auth.users and update their public.user_roles
    -- Note: We cannot query auth.users easily from here without permissions usually, but standard migrations run as superuser/admin.
    
    UPDATE public.user_roles
    SET role = 'admin'
    WHERE user_id IN (
        SELECT id FROM auth.users WHERE email = 'manohar.msbi2018@gmail.com'
    );
END $$;
