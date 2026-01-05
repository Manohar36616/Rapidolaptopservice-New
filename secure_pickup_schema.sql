-- Add pickup verification columns to bookings table
ALTER TABLE bookings 
ADD COLUMN IF NOT EXISTS pickup_reason TEXT,
ADD COLUMN IF NOT EXISTS pickup_signature TEXT,
ADD COLUMN IF NOT EXISTS pickup_photo_url TEXT;

-- Create storage bucket for pickup proofs if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('pickup-proofs', 'pickup-proofs', true)
ON CONFLICT (id) DO NOTHING;

-- Policy to allow authenticated users (partners) to select/view files
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'pickup-proofs' );

-- Policy to allow authenticated users to upload files
CREATE POLICY "Authenticated Upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'pickup-proofs' 
  AND auth.role() = 'authenticated'
);
