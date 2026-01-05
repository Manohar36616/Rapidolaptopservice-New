-- Add payout fields to technicians
ALTER TABLE technicians 
ADD COLUMN IF NOT EXISTS commission_percentage NUMERIC DEFAULT 45,
ADD COLUMN IF NOT EXISTS fixed_rates JSONB DEFAULT '{}';

-- Add cost tracking to booking parts
ALTER TABLE booking_parts 
ADD COLUMN IF NOT EXISTS cost_price NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS added_by_tech BOOLEAN DEFAULT false;

-- Add technician permission toggle to system settings
INSERT INTO system_settings (key, value, label, description)
VALUES 
('tech_can_manage_parts', 'false', 'Technician Part Management', 'Allows technicians to enter spare part prices and costs themselves.')
ON CONFLICT (key) DO NOTHING;

-- Update RLS for booking_parts to allow technicians to insert if setting is enabled 
-- (This is simplified, assuming admin handles it for now as per user request "later we can enable")
