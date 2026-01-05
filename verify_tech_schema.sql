-- Check if payout_mode exists on technicians
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'technicians' AND column_name = 'payout_mode';

-- Check if technician_service_rates table exists
SELECT table_name 
FROM information_schema.tables 
WHERE table_name = 'technician_service_rates';

-- Attempt to add them if missing (Safe Migration)
ALTER TABLE technicians ADD COLUMN IF NOT EXISTS payout_mode TEXT DEFAULT 'PERCENTAGE' CHECK (payout_mode IN ('PERCENTAGE', 'FIXED'));

CREATE TABLE IF NOT EXISTS technician_service_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    technician_id UUID REFERENCES technicians(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    rate NUMERIC NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(technician_id, service_name)
);

-- Enable RLS just in case
ALTER TABLE technician_service_rates ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'technician_service_rates' AND policyname = 'admin_full_access_rates') THEN
        CREATE POLICY admin_full_access_rates ON technician_service_rates
            FOR ALL
            TO authenticated
            USING (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'))
            WITH CHECK (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'));
    END IF;
END $$;
