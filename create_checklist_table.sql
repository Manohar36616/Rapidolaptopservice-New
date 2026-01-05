-- Create Service Checklist Table
CREATE TABLE IF NOT EXISTS public.booking_checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    item_text TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.booking_checklists ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Technicians can read/update their own job checklists" ON public.booking_checklists
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            JOIN public.technicians t ON (b.technician_id = t.id OR b.professional_id = t.id)
            WHERE b.id = booking_checklists.booking_id
            AND t.email = auth.jwt()->>'email'
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.bookings b
            JOIN public.technicians t ON (b.technician_id = t.id OR b.professional_id = t.id)
            WHERE b.id = booking_checklists.booking_id
            AND t.email = auth.jwt()->>'email'
        )
    );

CREATE POLICY "Admins can view all checklists" ON public.booking_checklists
    FOR SELECT
    TO authenticated
    USING (true); -- For now, standard authenticated access or tighter if role table used
