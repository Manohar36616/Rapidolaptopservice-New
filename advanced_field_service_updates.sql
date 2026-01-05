-- Phase 6: Advanced Field Service Updates

-- 1. Add diagnosis and pickup fields to bookings
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS actual_diagnosis TEXT,
ADD COLUMN IF NOT EXISTS is_pickup BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS laptop_model TEXT,
ADD COLUMN IF NOT EXISTS laptop_serial TEXT,
ADD COLUMN IF NOT EXISTS pickup_notes TEXT;

-- 2. Enhance booking_parts to support "Custom Services" (non-inventory items)
-- We'll add a 'name_override' column for custom services
ALTER TABLE public.booking_parts
ADD COLUMN IF NOT EXISTS name_override TEXT,
ADD COLUMN IF NOT EXISTS is_custom_service BOOLEAN DEFAULT false;

-- 3. Add column to track who finalized the financials
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS finalized_by_admin UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS finalized_at TIMESTAMP WITH TIME ZONE;

-- 4. Update RLS (Ensure admins can update these new fields)
-- Policy for inventory_items (already exists, but just in case)
-- Policy for booking_parts (already exists)

COMMENT ON COLUMN public.bookings.actual_diagnosis IS 'The real issue found by technician after diagnosis';
COMMENT ON COLUMN public.booking_parts.name_override IS 'Custom service name like Motherboard Repair';
