-- =========================================================================
-- GENOID TECH - SUPABASE PRODUCTION DATABASE SCHEMA
-- Learn. Build. Automate. Grow.
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROGRAMS TABLE
CREATE TABLE IF NOT EXISTS public.programs (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    topic TEXT NOT NULL,
    level TEXT NOT NULL,
    delivery_mode TEXT NOT NULL,
    duration TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'English',
    price NUMERIC NOT NULL DEFAULT 0,
    buddy_price NUMERIC DEFAULT 0,
    is_free BOOLEAN NOT NULL DEFAULT false,
    status TEXT NOT NULL CHECK (status IN ('Upcoming', 'Enrolling', 'In Progress', 'Archived', 'Completed')),
    is_published BOOLEAN NOT NULL DEFAULT true,
    prerequisites TEXT[] DEFAULT '{}',
    curriculum JSONB DEFAULT '[]'::jsonb,
    learning_outcomes TEXT[] DEFAULT '{}',
    faqs JSONB DEFAULT '[]'::jsonb,
    registration_url TEXT DEFAULT '',
    start_date TEXT DEFAULT '',
    is_sample_data BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    tech_stack TEXT[] NOT NULL DEFAULT '{}',
    github_url TEXT DEFAULT '',
    live_url TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    banner_type TEXT DEFAULT '',
    is_featured BOOLEAN NOT NULL DEFAULT false,
    highlights TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ARTICLES & RESOURCES TABLE
CREATE TABLE IF NOT EXISTS public.articles (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    read_time TEXT NOT NULL DEFAULT '5 min read',
    author TEXT NOT NULL DEFAULT 'Genoid Tech Editorial',
    tags TEXT[] DEFAULT '{}',
    is_published BOOLEAN NOT NULL DEFAULT true,
    published_at DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. CERTIFICATES TABLE (Secure Verification)
CREATE TABLE IF NOT EXISTS public.certificates (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    certificate_id TEXT UNIQUE NOT NULL,
    recipient_name TEXT NOT NULL,
    program_name TEXT NOT NULL,
    issue_date DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Verified', 'Revoked', 'Pending')),
    skills_covered TEXT[] DEFAULT '{}',
    issuer TEXT NOT NULL DEFAULT 'Genoid Tech Educational Services',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. PROGRAM REGISTRATIONS TABLE
CREATE TABLE IF NOT EXISTS public.registrations (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    program_id TEXT NOT NULL,
    program_title TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    profession TEXT NOT NULL,
    experience_level TEXT DEFAULT 'Beginner',
    notes TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Contacted', 'Cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. CONTACT INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. USER PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT DEFAULT '',
    interest TEXT DEFAULT 'Artificial Intelligence',
    bio TEXT DEFAULT '',
    github_url TEXT DEFAULT '',
    linkedin_url TEXT DEFAULT '',
    role TEXT DEFAULT 'student',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 1. Public Read Policies
CREATE POLICY "Public can view published programs" ON public.programs
    FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view projects" ON public.projects
    FOR SELECT USING (true);

CREATE POLICY "Public can view published articles" ON public.articles
    FOR SELECT USING (is_published = true);

CREATE POLICY "Public can verify valid certificates by ID" ON public.certificates
    FOR SELECT USING (true);

CREATE POLICY "Public and users can view profiles" ON public.profiles
    FOR SELECT USING (true);

-- 2. Public Insert Policies (Contact, Registrations & Profiles)
CREATE POLICY "Public can submit contact inquiries" ON public.contact_messages
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Public can submit program registrations" ON public.registrations
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can create and update profiles" ON public.profiles
    FOR ALL USING (true) WITH CHECK (true);

-- 3. Authenticated Admin Full Access Policies
CREATE POLICY "Admin full access to programs" ON public.programs
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access to projects" ON public.projects
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access to articles" ON public.articles
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access to certificates" ON public.certificates
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access to registrations" ON public.registrations
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access to contact messages" ON public.contact_messages
    FOR ALL TO authenticated USING (true) WITH CHECK (true);
