-- FIX: Allow technicians to manage parts for their assigned bookings
-- Run this in Supabase SQL Editor

-- 1. Enable RLS (should already be enabled, but let's be sure)
ALTER TABLE public.booking_parts ENABLE ROW LEVEL SECURITY;

-- 2. Technicians can view parts for bookings assigned to them
CREATE POLICY "Technicians view assigned booking parts" ON public.booking_parts
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            WHERE b.id = booking_parts.booking_id
            AND (
                b.technician_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
                OR 
                b.professional_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
            )
        )
    );

-- 3. Technicians can insert parts for bookings assigned to them
CREATE POLICY "Technicians insert assigned booking parts" ON public.booking_parts
    FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.bookings b
            WHERE b.id = booking_id
            AND b.status = 'IN_PROGRESS'
            AND (
                b.technician_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
                OR 
                b.professional_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
            )
        )
    );

-- 4. Technicians can delete parts for bookings assigned to them (if they made a mistake)
CREATE POLICY "Technicians delete assigned booking parts" ON public.booking_parts
    FOR DELETE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            WHERE b.id = booking_parts.booking_id
            AND b.status = 'IN_PROGRESS'
            AND (
                b.technician_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
                OR 
                b.professional_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
            )
        )
    );

-- 5. Technicians can update parts for bookings assigned to them
CREATE POLICY "Technicians update assigned booking parts" ON public.booking_parts
    FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            WHERE b.id = booking_parts.booking_id
            AND b.status = 'IN_PROGRESS'
            AND (
                b.technician_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
                OR 
                b.professional_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
            )
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.bookings b
            WHERE b.id = booking_id
            AND b.status = 'IN_PROGRESS'
            AND (
                b.technician_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
                OR 
                b.professional_id::text IN (
                    SELECT id::text FROM public.technicians 
                    WHERE email = auth.jwt() ->> 'email'
                )
            )
        )
    );

-- 6. Grant basic permissions to authenticated role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_parts TO authenticated;
