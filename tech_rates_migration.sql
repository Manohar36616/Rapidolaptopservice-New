-- Migration to add hybrid payout support
ALTER TABLE technicians ADD COLUMN IF NOT EXISTS payout_mode TEXT DEFAULT 'PERCENTAGE' CHECK (payout_mode IN ('PERCENTAGE', 'FIXED'));

-- Create structured table for service-specific fixed rates for technicians
CREATE TABLE IF NOT EXISTS technician_service_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    technician_id UUID REFERENCES technicians(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    rate NUMERIC NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(technician_id, service_name)
);

-- Enable RLS for the new table
ALTER TABLE technician_service_rates ENABLE ROW LEVEL SECURITY;

-- Allow admins full access
CREATE POLICY admin_full_access_rates ON technician_service_rates
    FOR ALL
    TO authenticated
    USING (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'))
    WITH CHECK (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'));

-- Allow technicians to view their OWN rates
CREATE POLICY technician_view_own_rates ON technician_service_rates
    FOR SELECT
    TO authenticated
    USING (technician_id = auth.uid());
