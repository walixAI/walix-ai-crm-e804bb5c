CREATE TABLE public.contact_ai_suggestion_cache (
  contact_id uuid PRIMARY KEY REFERENCES public.contacts(id) ON DELETE CASCADE,
  tenant_id uuid NOT NULL,
  fingerprint text NOT NULL,
  suggestions jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.contact_ai_suggestion_cache TO authenticated;
GRANT ALL ON public.contact_ai_suggestion_cache TO service_role;
ALTER TABLE public.contact_ai_suggestion_cache ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cache by visible contact" ON public.contact_ai_suggestion_cache FOR ALL TO authenticated
USING (tenant_id = public.get_user_tenant(auth.uid()) AND EXISTS (SELECT 1 FROM public.contacts c WHERE c.id = contact_id AND c.tenant_id = contact_ai_suggestion_cache.tenant_id))
WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()) AND EXISTS (SELECT 1 FROM public.contacts c WHERE c.id = contact_id AND c.tenant_id = contact_ai_suggestion_cache.tenant_id));