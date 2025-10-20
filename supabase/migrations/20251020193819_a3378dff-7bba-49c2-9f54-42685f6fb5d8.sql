-- Correction des politiques RLS pour protéger les données sensibles

-- 1. Restreindre l'accès aux données clients (PII protection)
DROP POLICY IF EXISTS "Authenticated users can view customers" ON public.customers;
CREATE POLICY "Users can view own created customers"
  ON public.customers
  FOR SELECT
  USING (auth.uid() = created_by);

DROP POLICY IF EXISTS "Authenticated users can update customers" ON public.customers;
CREATE POLICY "Users can update own created customers"
  ON public.customers
  FOR UPDATE
  USING (auth.uid() = created_by);

-- 2. Restreindre l'accès aux factures
DROP POLICY IF EXISTS "Authenticated users can view invoices" ON public.invoices;
CREATE POLICY "Users can view own created invoices"
  ON public.invoices
  FOR SELECT
  USING (auth.uid() = created_by);

DROP POLICY IF EXISTS "Authenticated users can update invoices" ON public.invoices;
CREATE POLICY "Users can update own created invoices"
  ON public.invoices
  FOR UPDATE
  USING (auth.uid() = created_by);

-- 3. Restreindre l'accès aux soumissions
DROP POLICY IF EXISTS "Authenticated users can view quotes" ON public.quotes;
CREATE POLICY "Users can view own created quotes"
  ON public.quotes
  FOR SELECT
  USING (auth.uid() = created_by);

DROP POLICY IF EXISTS "Authenticated users can update quotes" ON public.quotes;
CREATE POLICY "Users can update own created quotes"
  ON public.quotes
  FOR UPDATE
  USING (auth.uid() = created_by);

-- 4. Restreindre l'accès aux services
DROP POLICY IF EXISTS "Authenticated users can view services" ON public.services;
CREATE POLICY "Users can view own services"
  ON public.services
  FOR SELECT
  USING (auth.uid() = created_by OR auth.uid() = assigned_to);

DROP POLICY IF EXISTS "Authenticated users can update services" ON public.services;
CREATE POLICY "Users can update own created services"
  ON public.services
  FOR UPDATE
  USING (auth.uid() = created_by);

-- 5. Ajouter les politiques DELETE manquantes
CREATE POLICY "Users can delete own customers"
  ON public.customers
  FOR DELETE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can delete own invoices"
  ON public.invoices
  FOR DELETE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can delete own quotes"
  ON public.quotes
  FOR DELETE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can delete own services"
  ON public.services
  FOR DELETE
  USING (auth.uid() = created_by);