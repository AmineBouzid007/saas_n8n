-- Signed-in users need the basic SELECT privilege before Row Level Security policies apply.
-- Without it the dashboard fails with: 42501 permission denied for table runs.
-- Read-only, signed-in users only. The policies from 0001 still limit rows to the owner.
-- `logs` stays private.
grant select on public.runs to authenticated;
grant select on public.outputs to authenticated;
