-- Startilo: link workflow runs to app users and let users read only their own results.
-- Safe to run more than once. Run in Supabase: SQL Editor -> paste -> Run.
-- Additive only: no existing column, row or policy is changed or removed.

-- 1. Who owns a run. Filled by the n8n workflow from a hidden form field (see docs/n8n-changes.md).
alter table public.runs
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists runs_user_id_idx on public.runs (user_id);

-- 2. Signed-in users may READ their own runs. No insert/update/delete for users:
--    only the workflow writes runs.
drop policy if exists "Users read own runs" on public.runs;
create policy "Users read own runs"
  on public.runs for select to authenticated
  using (user_id = (select auth.uid()));

-- 3. Signed-in users may READ the outputs (understanding, questions, strategy) of their own runs.
drop policy if exists "Users read outputs of own runs" on public.outputs;
create policy "Users read outputs of own runs"
  on public.outputs for select to authenticated
  using (
    exists (
      select 1 from public.runs r
      where r.id = outputs.run_id and r.user_id = (select auth.uid())
    )
  );

-- 4. public.logs is intentionally NOT readable by users (internal costs and error text).
--    Row Level Security stays on, so it remains private.
