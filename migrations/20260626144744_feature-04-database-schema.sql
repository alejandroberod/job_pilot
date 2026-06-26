-- ============================================================
-- Feature 04 — Database Schema
-- profiles, agent_runs, jobs, agent_logs + RLS policies
-- ============================================================

-- ── profiles ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id                  uuid        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name           text,
  email               text,
  phone               text,
  location            text,
  current_title       text,
  experience_level    text,
  years_experience    integer,
  skills              text[]      DEFAULT '{}',
  industries          text[]      DEFAULT '{}',
  work_experience     jsonb,
  education           jsonb,
  job_titles_seeking  text[]      DEFAULT '{}',
  remote_preference   text,
  preferred_locations text[]      DEFAULT '{}',
  salary_expectation  text,
  cover_letter_tone   text,
  linkedin_url        text,
  portfolio_url       text,
  work_authorization  text,
  resume_pdf_url      text,
  is_complete         boolean     NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

-- Auto-update updated_at on every UPDATE
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Auto-create minimal profile row when a user registers
CREATE OR REPLACE FUNCTION public.create_profile_for_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, created_at, updated_at)
  VALUES (NEW.id, NEW.email, now(), now())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.create_profile_for_new_user();

-- RLS — profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles: select own"
  ON public.profiles FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "profiles: insert own"
  ON public.profiles FOR INSERT
  WITH CHECK (id = auth.uid());

CREATE POLICY "profiles: update own"
  ON public.profiles FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY "profiles: delete own"
  ON public.profiles FOR DELETE
  USING (id = auth.uid());


-- ── agent_runs ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.agent_runs (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             uuid        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status              text        NOT NULL DEFAULT 'running',
  job_title_searched  text,
  location_searched   text,
  jobs_found          integer     NOT NULL DEFAULT 0,
  started_at          timestamptz NOT NULL DEFAULT now(),
  completed_at        timestamptz
);

-- RLS — agent_runs
ALTER TABLE public.agent_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "agent_runs: select own"
  ON public.agent_runs FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "agent_runs: insert own"
  ON public.agent_runs FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "agent_runs: update own"
  ON public.agent_runs FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "agent_runs: delete own"
  ON public.agent_runs FOR DELETE
  USING (user_id = auth.uid());


-- ── jobs ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.jobs (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id              uuid        REFERENCES public.agent_runs(id) ON DELETE SET NULL,
  user_id             uuid        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  source              text        NOT NULL,
  source_url          text,
  external_apply_url  text,
  title               text,
  company             text,
  location            text,
  salary              text,
  job_type            text,
  about_role          text,
  responsibilities    text[]      DEFAULT '{}',
  requirements        text[]      DEFAULT '{}',
  nice_to_have        text[]      DEFAULT '{}',
  benefits            text[]      DEFAULT '{}',
  about_company       text,
  match_score         integer,
  match_reason        text,
  matched_skills      text[]      DEFAULT '{}',
  missing_skills      text[]      DEFAULT '{}',
  company_research    jsonb,
  found_at            timestamptz NOT NULL DEFAULT now()
);

-- RLS — jobs
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "jobs: select own"
  ON public.jobs FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "jobs: insert own"
  ON public.jobs FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "jobs: update own"
  ON public.jobs FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "jobs: delete own"
  ON public.jobs FOR DELETE
  USING (user_id = auth.uid());


-- ── agent_logs ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.agent_logs (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id      uuid        REFERENCES public.agent_runs(id) ON DELETE CASCADE,
  user_id     uuid        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message     text        NOT NULL,
  level       text        NOT NULL DEFAULT 'info',
  job_id      uuid        REFERENCES public.jobs(id) ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- RLS — agent_logs
ALTER TABLE public.agent_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "agent_logs: select own"
  ON public.agent_logs FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "agent_logs: insert own"
  ON public.agent_logs FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "agent_logs: update own"
  ON public.agent_logs FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "agent_logs: delete own"
  ON public.agent_logs FOR DELETE
  USING (user_id = auth.uid());
