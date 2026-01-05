-- Create system_settings table
CREATE TABLE IF NOT EXISTS public.system_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    label TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- Policies: Admin Full Access, Everyone Read (for calculating prices etc)
CREATE POLICY "Admins full access" ON public.system_settings
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Authenticated read access" ON public.system_settings
FOR SELECT TO authenticated
USING (true);

-- Grant permissions
GRANT ALL ON TABLE public.system_settings TO authenticated;

-- Insert Default Settings (if not exist)
INSERT INTO public.system_settings (key, value, label, description)
VALUES 
    ('service_fee', '49', 'Platform Service Fee', 'Base fee charged per booking (₹)'),
    ('gst_percentage', '18', 'GST Percentage', 'Tax rate applicable on services (%)'),
    ('company_phone', '"9123456789"', 'Support Phone', 'Contact number displayed to customers'),
    ('company_email', '"support@rapidolaptop.com"', 'Support Email', 'Email displayed to customers')
ON CONFLICT (key) DO NOTHING;
