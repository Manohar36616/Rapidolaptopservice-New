-- Allow Admins to update any booking (Access Control)
-- This fixes the "Technician Assignment" persistence issue
CREATE POLICY "Admins update all bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Allow Users to update their own bookings (e.g. Cancellation)
CREATE POLICY "Users update own bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Allow Technicians to update bookings they are assigned to
-- Note: This assumes 'technician_id' matches or linked to auth.uid via a lookup
-- Since the exact schema of 'technicians' table vs auth.users is dynamic in code,
-- we'll rely on the Admin fix first. If technicians have issues, we can refine this.
