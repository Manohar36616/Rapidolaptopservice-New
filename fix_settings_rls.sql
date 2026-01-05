-- 1. Migrate `value` column to TEXT if it is currently JSON/JSONB
-- We use a DO block to safely handle the alteration
DO $$
BEGIN
    -- Check if column exists and is not text
    IF EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'system_settings' 
        AND column_name = 'value' 
        AND data_type IN ('json', 'jsonb')
    ) THEN
        -- Convert to text. We trim quotes if it was a JSON string to keep it clean.
        ALTER TABLE system_settings 
        ALTER COLUMN value TYPE TEXT USING (
            CASE 
                WHEN jsonb_typeof(value::jsonb) = 'string' THEN value::jsonb->>0
                ELSE value::text
            END
        );
    END IF;
END $$;

-- 2. Ensure table exists (if it didn't before)
CREATE TABLE IF NOT EXISTS system_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    label TEXT,
    description TEXT,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Enable RLS
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

-- 4. Re-apply policies (Idempotent: drop first to avoid errors)
DROP POLICY IF EXISTS "Allow public read access" ON system_settings;
CREATE POLICY "Allow public read access" ON system_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow admin full access" ON system_settings;
CREATE POLICY "Allow admin full access" ON system_settings FOR ALL TO authenticated 
USING (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'))
WITH CHECK (EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin'));

-- 5. Insert/Update default settings
INSERT INTO system_settings (key, value, label, description)
VALUES 
    ('gst_percentage', '18', 'GST Percentage', 'Tax rate applicable on services (%)'),
    ('platform_fee', '99', 'Platform Service Fee', 'Base fee charged per booking (₹)'),
    ('support_email', 'support@rapidolaptop.com', 'Support Email', 'Email displayed to customers'),
    ('support_phone', '9123456789', 'Support Phone', 'Contact number displayed to customers')
ON CONFLICT (key) DO UPDATE SET 
    value = EXCLUDED.value,
    label = EXCLUDED.label,
    description = EXCLUDED.description;
