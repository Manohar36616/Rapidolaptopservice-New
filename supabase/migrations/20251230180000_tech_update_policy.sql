-- Allow technicians to update their assigned bookings (status, estimates, final amount)
CREATE POLICY "Technicians update assigned bookings" ON public.bookings
    FOR UPDATE 
    USING (
        EXISTS (
            SELECT 1 FROM public.technicians t
            WHERE t.id = technician_id AND t.phone = (SELECT phone FROM public.users u WHERE u.id = auth.uid())
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.technicians t
            WHERE t.id = technician_id AND t.phone = (SELECT phone FROM public.users u WHERE u.id = auth.uid())
        )
    );
