-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Create Audits Table
CREATE TABLE IF NOT EXISTS public.audits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name TEXT,
    email TEXT,
    tools JSONB NOT NULL,
    result JSONB NOT NULL,
    user_id UUID REFERENCES auth.users(id), -- Link to authenticated user
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Leads Table
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    company TEXT,
    role TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable RLS
ALTER TABLE public.audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 4. Set Up Policies
-- Allow anyone to insert (for the audit form)
CREATE POLICY "Allow public insert on audits" ON public.audits 
FOR INSERT WITH CHECK (true);

-- Allow users to read their own audits
CREATE POLICY "Allow users to read own audits" ON public.audits 
FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

-- Allow public read by ID (for shareable links)
CREATE POLICY "Allow public read by ID" ON public.audits 
FOR SELECT USING (true);

-- Leads policies
CREATE POLICY "Allow public insert on leads" ON public.leads 
FOR INSERT WITH CHECK (true);
