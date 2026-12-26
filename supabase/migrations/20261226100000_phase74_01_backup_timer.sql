-- Phase 74: the nightly backup is started by the database, not by GitHub's own schedule.
-- GitHub runs "schedule" workflows best-effort and was starting this backup 3-4 hours late (Dec 2026).
-- A workflow_dispatch call starts at once, so a pg_cron job at 03:00 UTC (08:00 PKT) now asks GitHub
-- to run the Daily Backup workflow. The GitHub schedule stays only as a fallback (see the workflow).
--
-- The GitHub token (fine-grained, this repository only, Actions: read & write) lives in Supabase Vault
-- under the name 'github_backup_token'. It is NOT in this file. Until it is saved the job only writes
-- a 'no_token' row to backup_trigger_log and does nothing else.

create extension if not exists pg_net;

create table if not exists public.backup_trigger_log (
  id          bigint generated always as identity primary key,
  fired_at    timestamptz not null default now(),
  request_id  bigint,
  status      text not null,   -- sent | ok | failed | no_token | error
  http_status integer,
  detail      text
);
alter table public.backup_trigger_log enable row level security;
drop policy if exists p_select on public.backup_trigger_log;
create policy p_select on public.backup_trigger_log for select to authenticated
  using (public.is_owner() or public.has_role('auditor') or public.has_role('backup'));
revoke all on public.backup_trigger_log from anon, authenticated;
grant select on public.backup_trigger_log to authenticated;

create or replace function public._fn_cron_trigger_github_backup()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $fn$
declare
  v_token text;
  v_req   bigint;
begin
  select decrypted_secret into v_token from vault.decrypted_secrets where name = 'github_backup_token' limit 1;
  if v_token is null or btrim(v_token) = '' then
    insert into public.backup_trigger_log(status, detail) values ('no_token', 'Vault secret github_backup_token is not set');
    return;
  end if;

  select net.http_post(
    url     := 'https://api.github.com/repos/Miladraza123/HiTech-Accounting-System-/actions/workflows/daily-backup.yml/dispatches',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || btrim(v_token),
      'Accept', 'application/vnd.github+json',
      'X-GitHub-Api-Version', '2022-11-28',
      'User-Agent', 'hitech-backup-timer'),
    body    := jsonb_build_object('ref', 'claude/business-management-system-design-kz3ce2')
  ) into v_req;

  insert into public.backup_trigger_log(request_id, status) values (v_req, 'sent');
exception when others then
  insert into public.backup_trigger_log(status, detail) values ('error', left(sqlerrm, 300));
end
$fn$;

-- Ten minutes later: read GitHub's answer (204 = the run was started) into the log.
create or replace function public._fn_cron_check_github_backup()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $fn$
begin
  update public.backup_trigger_log l
     set http_status = r.status_code,
         status = case when r.status_code = 204 then 'ok' else 'failed' end,
         detail = case when r.status_code = 204 then null else left(coalesce(r.content, r.error_msg, ''), 300) end
    from net._http_response r
   where r.id = l.request_id and l.status = 'sent';
end
$fn$;

revoke all on function public._fn_cron_trigger_github_backup() from public, anon, authenticated;
revoke all on function public._fn_cron_check_github_backup() from public, anon, authenticated;

select cron.schedule('github-backup-trigger', '0 3 * * *', $$select public._fn_cron_trigger_github_backup()$$);
select cron.schedule('github-backup-trigger-check', '10 3 * * *', $$select public._fn_cron_check_github_backup()$$);
