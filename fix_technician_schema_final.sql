-- COMPREHENSIVE TECHNICIAN REPAIR SCRIPT
-- Run this to fix 400 Bad Request errors and Permission issues.

BEGIN;

-- 1. Ensure 'payout_mode' column exists with correct type
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'technicians' AND column_name = 'payout_mode') THEN
        ALTER TABLE technicians ADD COLUMN payout_mode TEXT DEFAULT 'PERCENTAGE';
        ALTER TABLE technicians ADD CONSTRAINT check_payout_mode CHECK (payout_mode IN ('PERCENTAGE', 'FIXED'));
    END IF;
END $$;

-- 2. Ensure 'fixed_rates' JSONB column exists (for legacy/easy access)
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'technicians' AND column_name = 'fixed_rates') THEN
        ALTER TABLE technicians ADD COLUMN fixed_rates JSONB DEFAULT '{}'::jsonb;
    END IF;
END $$;

-- 3. Ensure 'commission_percentage' exists
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'technicians' AND column_name = 'commission_percentage') THEN
        ALTER TABLE technicians ADD COLUMN commission_percentage NUMERIC DEFAULT 45;
    END IF;
END $$;

-- 4. Create/Verify 'technician_service_rates' table
CREATE TABLE IF NOT EXISTS technician_service_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    technician_id UUID REFERENCES technicians(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    rate NUMERIC NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(technician_id, service_name)
);

-- 5. RESET RLS POLICIES (Fixes 403 Forbidden / Silent Failures)
ALTER TABLE technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE technician_service_rates ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts/stale logic
DROP POLICY IF EXISTS "Public read access" ON technicians;
DROP POLICY IF EXISTS "Admin full access" ON technicians;
DROP POLICY IF EXISTS "Technicians can read own data" ON technicians;
DROP POLICY IF EXISTS "admin_full_access_rates" ON technician_service_rates;
DROP POLICY IF EXISTS "tech_read_own_rates" ON technician_service_rates;

-- Re-create Policies for Technicians
CREATE POLICY "Public read access" ON technicians FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON technicians FOR ALL USING (
  EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
) WITH CHECK (
  EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
);

-- Re-create Policies for Rates
CREATE POLICY "admin_full_access_rates" ON technician_service_rates FOR ALL USING (
  EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
) WITH CHECK (
  EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin')
);

COMMIT;
