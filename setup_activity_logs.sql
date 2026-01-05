-- Activity Logs System
-- Run this in Supabase SQL Editor

-- 1. Create the activity_logs table
CREATE TABLE IF NOT EXISTS public.activity_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    action_type TEXT NOT NULL, -- 'CREATED', 'UPDATED', 'ASSIGNED', 'COMPLETED'
    description TEXT NOT NULL, -- e.g. "Tech Manohar L assigned"
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. Enable RLS
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Admin view all
CREATE POLICY "Admins view all logs" ON public.activity_logs
FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- 4. Trigger Function
CREATE OR REPLACE FUNCTION public.handle_booking_activity()
RETURNS TRIGGER AS $$
DECLARE
    log_description TEXT;
    log_action TEXT;
BEGIN
    -- Check for INSERT (New Booking)
    IF (TG_OP = 'INSERT') THEN
        log_action := 'CREATED';
        log_description := 'New booking received';
        INSERT INTO public.activity_logs (booking_id, action_type, description, metadata)
        VALUES (NEW.id, log_action, log_description, jsonb_build_object('customer', NEW.customer_name));
        RETURN NEW;
    END IF;

    -- Check for UPDATE
    IF (TG_OP = 'UPDATE') THEN
        -- Status Change
        IF (OLD.status <> NEW.status) THEN
            log_action := 'UPDATED';
            log_description := 'Status changed to ' || NEW.status;
            -- Special case for Completion
            IF (NEW.status = 'COMPLETED') THEN
                log_action := 'COMPLETED';
                log_description := 'Job marked as completed';
            END IF;
            
            INSERT INTO public.activity_logs (booking_id, action_type, description)
            VALUES (NEW.id, log_action, log_description);
        END IF;

        -- Technician Assignment
        IF (OLD.technician_id IS DISTINCT FROM NEW.technician_id AND NEW.technician_id IS NOT NULL) THEN
            log_action := 'ASSIGNED';
            -- Try to get tech name if available in NEW, otherwise generic
            log_description := 'Technician assigned to job';
             IF (NEW.professional_name IS NOT NULL) THEN
                log_description := 'Tech ' || NEW.professional_name || ' assigned';
            END IF;

            INSERT INTO public.activity_logs (booking_id, action_type, description)
            VALUES (NEW.id, log_action, log_description);
        END IF;
        
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Create Trigger
DROP TRIGGER IF EXISTS on_booking_change_log ON public.bookings;
CREATE TRIGGER on_booking_change_log
    AFTER INSERT OR UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION public.handle_booking_activity();

-- 6. Grant Permissions
GRANT ALL ON public.activity_logs TO authenticated;
