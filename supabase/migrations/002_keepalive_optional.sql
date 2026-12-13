-- 002_keepalive_optional.sql — OPTIONAL. A tiny public function used by the GitHub Action
-- (.github/workflows/keep-alive.yml) to send a real query every 3 days so the free project is not paused for inactivity.
-- It returns the number 1 and exposes no data.
create or replace function public.ping()
returns int language sql stable set search_path = '' as $$ select 1 $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon, authenticated;
