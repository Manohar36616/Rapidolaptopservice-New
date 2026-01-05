-- Fix RLS for bookings to allow customers to insert their own bookings
CREATE POLICY "Customers can insert own bookings" ON public.bookings
    FOR INSERT WITH CHECK (auth.uid() = customer_id OR auth.uid() = user_id);

CREATE POLICY "Customers can update own bookings" ON public.bookings
    FOR UPDATE USING (auth.uid() = customer_id OR auth.uid() = user_id);

-- Ensure public.users table can be updated by the owner (to save phone number)
CREATE POLICY "Users can update own record" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Add a column to users if not exists for profile_image or other metadata if needed
-- (Not strictly required for this fix, but good for future)
