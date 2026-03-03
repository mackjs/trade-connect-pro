
-- Fix RLS policies: change from RESTRICTIVE to PERMISSIVE (default)
-- PostgreSQL requires at least one PERMISSIVE policy for access; RESTRICTIVE-only blocks everything

-- brokers
DROP POLICY IF EXISTS "Anyone can read brokers" ON public.brokers;
CREATE POLICY "Anyone can read brokers" ON public.brokers FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can insert brokers" ON public.brokers;
CREATE POLICY "Admins can insert brokers" ON public.brokers FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can update brokers" ON public.brokers;
CREATE POLICY "Admins can update brokers" ON public.brokers FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can delete brokers" ON public.brokers;
CREATE POLICY "Admins can delete brokers" ON public.brokers FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- countries
DROP POLICY IF EXISTS "Anyone can read countries" ON public.countries;
CREATE POLICY "Anyone can read countries" ON public.countries FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can insert countries" ON public.countries;
CREATE POLICY "Admins can insert countries" ON public.countries FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can update countries" ON public.countries;
CREATE POLICY "Admins can update countries" ON public.countries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can delete countries" ON public.countries;
CREATE POLICY "Admins can delete countries" ON public.countries FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- broker_countries
DROP POLICY IF EXISTS "Anyone can read broker_countries" ON public.broker_countries;
CREATE POLICY "Anyone can read broker_countries" ON public.broker_countries FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can insert broker_countries" ON public.broker_countries;
CREATE POLICY "Admins can insert broker_countries" ON public.broker_countries FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can update broker_countries" ON public.broker_countries;
CREATE POLICY "Admins can update broker_countries" ON public.broker_countries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can delete broker_countries" ON public.broker_countries;
CREATE POLICY "Admins can delete broker_countries" ON public.broker_countries FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

-- user_roles
DROP POLICY IF EXISTS "Users can read own roles" ON public.user_roles;
CREATE POLICY "Users can read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());
