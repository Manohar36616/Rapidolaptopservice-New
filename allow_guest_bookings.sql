-- Make customer_id nullable to support off-platform/manual bookings
ALTER TABLE public.bookings ALTER COLUMN customer_id DROP NOT NULL;
