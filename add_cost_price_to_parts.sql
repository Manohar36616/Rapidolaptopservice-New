-- Add cost_price to booking_parts for profit calculation
ALTER TABLE public.booking_parts 
ADD COLUMN IF NOT EXISTS cost_price DECIMAL(10,2) DEFAULT 0.00;

-- Step 2: (Optional) If you want to initialize historical records with 0 instead of 70%
-- UPDATE public.booking_parts SET cost_price = 0 WHERE cost_price IS NULL;
