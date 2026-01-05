-- Add RLS policies for Admins to manage everything in bookings
CREATE POLICY "Admins can manage all bookings" ON public.bookings
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_id = auth.uid() AND role = 'admin'
        )
    );

-- Add RLS policy for Technicians to view and update bookings
-- (Currently simple: they can see all bookings to stay flexible, but 
-- in production you'd limit to assigned ones)
CREATE POLICY "Technicians can view/update bookings" ON public.bookings
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_id = auth.uid() AND role = 'technician'
        )
    );

CREATE POLICY "Technicians can update status" ON public.bookings
    FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_id = auth.uid() AND role = 'technician'
        )
    )
    WITH CHECK (true);
