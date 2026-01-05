-- Helper internal function to calculate and update totals
CREATE OR REPLACE FUNCTION public.update_booking_total_from_parts_internal(p_booking_id UUID)
RETURNS VOID AS $$
DECLARE
    v_parts_total NUMERIC := 0;
    v_base_services_total NUMERIC := 0;
    v_service_fee NUMERIC := 49;
BEGIN
    -- 1. Calculate sum of parts/services in booking_parts
    SELECT COALESCE(SUM(total_price), 0)
    INTO v_parts_total
    FROM public.booking_parts
    WHERE booking_id = p_booking_id;

    -- 2. Calculate sum of base services in bookings table
    SELECT 
        COALESCE(
            (SELECT SUM((item->>'price')::numeric * (COALESCE(item->>'quantity', '1'))::numeric)
             FROM jsonb_array_elements(service_items) AS item),
            0
        ), 
        COALESCE(service_fee, 49)
    INTO v_base_services_total, v_service_fee
    FROM public.bookings
    WHERE id = p_booking_id;

    -- 3. Update the booking
    UPDATE public.bookings
    SET 
        total_amount = v_base_services_total + v_parts_total + v_service_fee,
        subtotal = v_base_services_total + v_parts_total,
        updated_at = NOW()
    WHERE id = p_booking_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Main trigger function
CREATE OR REPLACE FUNCTION public.update_booking_total_from_parts()
RETURNS TRIGGER AS $$
DECLARE
    v_booking_id UUID;
BEGIN
    IF (TG_OP = 'DELETE') THEN
        v_booking_id := OLD.booking_id;
    ELSE
        v_booking_id := NEW.booking_id;
    END IF;

    -- Call internal helper
    PERFORM public.update_booking_total_from_parts_internal(v_booking_id);

    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to fire on any change to booking_parts
DROP TRIGGER IF EXISTS trigger_update_booking_total ON public.booking_parts;
CREATE TRIGGER trigger_update_booking_total
AFTER INSERT OR UPDATE OR DELETE ON public.booking_parts
FOR EACH ROW
EXECUTE FUNCTION public.update_booking_total_from_parts();

-- Initial migration to sync all existing totals
DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r IN SELECT id FROM public.bookings LOOP
        PERFORM public.update_booking_total_from_parts_internal(r.id);
    END LOOP;
END $$;
