-- Create rate_cards table
CREATE TABLE IF NOT EXISTS public.rate_cards (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    category TEXT NOT NULL,
    job_title TEXT NOT NULL,
    description TEXT,
    customer_price NUMERIC DEFAULT 0,
    technician_rate NUMERIC DEFAULT 0,
    is_active_customer BOOLEAN DEFAULT TRUE,
    is_active_technician BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.rate_cards ENABLE ROW LEVEL SECURITY;

-- Policies

-- 1. Admins can do everything
CREATE POLICY "Admins full access" ON public.rate_cards
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 2. Customers can only see active customer rates
CREATE POLICY "Customers view active" ON public.rate_cards
FOR SELECT TO authenticated
USING (is_active_customer = true);

-- 3. Technicians can see active technician rates
CREATE POLICY "Technicians view active" ON public.rate_cards
FOR SELECT TO authenticated
USING (is_active_technician = true);

-- Grant permissions
GRANT ALL ON TABLE public.rate_cards TO authenticated;
