-- Phase 3 Schema Updates: Signatures and Photos
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS digital_signature TEXT,
ADD COLUMN IF NOT EXISTS before_photo_url TEXT,
ADD COLUMN IF NOT EXISTS after_photo_url TEXT;

-- Add comment explaining usage
COMMENT ON COLUMN public.bookings.digital_signature IS 'Base64 encoded PNG or SVG of the customer signature';
COMMENT ON COLUMN public.bookings.before_photo_url IS 'URL to the photo taken before service';
COMMENT ON COLUMN public.bookings.after_photo_url IS 'URL to the photo taken after service';
