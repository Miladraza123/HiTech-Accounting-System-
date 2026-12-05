-- Phase 71.01: "Other Costs" written by hand against a Sales Order or a Service Job (labour charges, petrol, ...).
--
-- Costing only: nothing is posted to the accounts (labour and petrol are usually booked elsewhere already).
-- Each entry is a label, an amount and a date; as many as needed; Owner/Accounts can add, change and delete them
-- (the audit trigger keeps who/when/old->new). Sales Order cost summary now includes them in "actual cost".
-- Purely additive: one new table, three new functions; fn_sales_order_cost_summary only gains `other_cost`.

create table if not exists public.order_cost_entries (
  id uuid primary key default gen_random_uuid(),
  sales_order_id uuid references public.sales_orders(id) on delete cascade,
  service_job_id uuid references public.service_jobs(id) on delete cascade,
  label text not null check (btrim(label) <> '' and char_length(label) <= 120),
  amount numeric(14, 2) not null check (amount > 0),
  cost_date date not null default current_date,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_by uuid references auth.users(id),
  updated_at timestamptz,
  check ((sales_order_id is not null)::int + (service_job_id is not null)::int = 1)
);
create index if not exists idx_order_cost_entries_so on public.order_cost_entries (sales_order_id) where sales_order_id is not null;
create index if not exists idx_order_cost_entries_sj on public.order_cost_entries (service_job_id) where service_job_id is not null;

drop trigger if exists trg_audit on public.order_cost_entries;
create trigger trg_audit after insert or update or delete on public.order_cost_entries for each row execute function public.fn_audit_row();

alter table public.order_cost_entries enable row level security;
drop policy if exists p_select on public.order_cost_entries;
create policy p_select on public.order_cost_entries for select to authenticated
  using (public.is_owner() or public.has_role('accounts') or public.has_role('auditor') or public.has_role('backup'));
revoke all on public.order_cost_entries from anon, authenticated;
grant select on public.order_cost_entries to authenticated;

create or replace function public.fn_add_order_cost(
  p_sales_order_id uuid,
  p_service_job_id uuid,
  p_label text,
  p_amount numeric,
  p_cost_date date
)
returns uuid
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_id uuid;
  v_status text;
begin
  if not (public.is_owner() or public.has_role('accounts')) then
    raise exception 'Only Owner or Accounts can write an order''s costs.';
  end if;
  if (p_sales_order_id is null) = (p_service_job_id is null) then
    raise exception 'Choose either a Sales Order or a Service Job.';
  end if;
  if btrim(coalesce(p_label, '')) = '' then
    raise exception 'Write what the cost is (for example Labour charges).';
  end if;
  if char_length(btrim(p_label)) > 120 then
    raise exception 'The cost name is too long.';
  end if;
  if p_amount is null or p_amount <= 0 then
    raise exception 'The amount must be more than zero.';
  end if;

  if p_sales_order_id is not null then
    select status into v_status from public.sales_orders where id = p_sales_order_id for update;
    if not found then raise exception 'Sales Order not found.'; end if;
  else
    select status into v_status from public.service_jobs where id = p_service_job_id for update;
    if not found then raise exception 'Service Job not found.'; end if;
  end if;
  if v_status = 'Cancelled' then
    raise exception 'A cancelled order cannot be changed.';
  end if;

  insert into public.order_cost_entries (sales_order_id, service_job_id, label, amount, cost_date)
  values (p_sales_order_id, p_service_job_id, btrim(p_label), round(p_amount, 2), coalesce(p_cost_date, current_date))
  returning id into v_id;
  return v_id;
end;
$fn$;

create or replace function public.fn_update_order_cost(p_id uuid, p_label text, p_amount numeric, p_cost_date date)
returns void
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_row record;
  v_status text;
begin
  if not (public.is_owner() or public.has_role('accounts')) then
    raise exception 'Only Owner or Accounts can write an order''s costs.';
  end if;
  select * into v_row from public.order_cost_entries where id = p_id for update;
  if v_row.id is null then raise exception 'Cost not found.'; end if;
  if btrim(coalesce(p_label, '')) = '' then raise exception 'Write what the cost is (for example Labour charges).'; end if;
  if char_length(btrim(p_label)) > 120 then raise exception 'The cost name is too long.'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'The amount must be more than zero.'; end if;

  if v_row.sales_order_id is not null then
    select status into v_status from public.sales_orders where id = v_row.sales_order_id;
  else
    select status into v_status from public.service_jobs where id = v_row.service_job_id;
  end if;
  if v_status = 'Cancelled' then raise exception 'A cancelled order cannot be changed.'; end if;

  update public.order_cost_entries
    set label = btrim(p_label), amount = round(p_amount, 2), cost_date = coalesce(p_cost_date, cost_date),
        updated_by = auth.uid(), updated_at = now()
    where id = p_id;
end;
$fn$;

create or replace function public.fn_delete_order_cost(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_row record;
  v_status text;
begin
  if not (public.is_owner() or public.has_role('accounts')) then
    raise exception 'Only Owner or Accounts can write an order''s costs.';
  end if;
  select * into v_row from public.order_cost_entries where id = p_id for update;
  if v_row.id is null then raise exception 'Cost not found.'; end if;
  if v_row.sales_order_id is not null then
    select status into v_status from public.sales_orders where id = v_row.sales_order_id;
  else
    select status into v_status from public.service_jobs where id = v_row.service_job_id;
  end if;
  if v_status = 'Cancelled' then raise exception 'A cancelled order cannot be changed.'; end if;
  delete from public.order_cost_entries where id = p_id;
end;
$fn$;

revoke all on function public.fn_add_order_cost(uuid, uuid, text, numeric, date) from public, anon;
revoke all on function public.fn_update_order_cost(uuid, text, numeric, date) from public, anon;
revoke all on function public.fn_delete_order_cost(uuid) from public, anon;
grant execute on function public.fn_add_order_cost(uuid, uuid, text, numeric, date) to authenticated;
grant execute on function public.fn_update_order_cost(uuid, text, numeric, date) to authenticated;
grant execute on function public.fn_delete_order_cost(uuid) to authenticated;

-- The Sales Order cost summary now also returns `other_cost` (the entries above), included in the actual cost.
create or replace function public.fn_sales_order_cost_summary(p_sales_order_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path to 'public'
as $fn$
declare
  v_subtotal numeric;
  v_estimated numeric;
  v_po_cost numeric;
  v_po_count int;
  v_job_cost numeric;
  v_other numeric;
  v_actual numeric;
begin
  if not (public.is_owner() or public.has_role('accounts')) then
    raise exception 'Only Owner or Accounts can see an order''s cost.';
  end if;

  select subtotal into v_subtotal from public.sales_orders where id = p_sales_order_id;
  if not found then
    raise exception 'Sales Order not found.';
  end if;

  select estimated_cost into v_estimated from public.sales_order_costs where sales_order_id = p_sales_order_id;

  select coalesce(sum(subtotal), 0), count(*) into v_po_cost, v_po_count
    from public.purchase_orders
    where linked_sales_order_id = p_sales_order_id and status <> 'Cancelled';

  select coalesce(sum(l.amount), 0) into v_job_cost
    from public.job_cost_ledger l
    join public.jobs j on j.id = l.job_id
    where j.sales_order_id = p_sales_order_id;

  select coalesce(sum(amount), 0) into v_other
    from public.order_cost_entries where sales_order_id = p_sales_order_id;

  v_actual := v_po_cost + v_job_cost + v_other;

  return jsonb_build_object(
    'sales_subtotal', v_subtotal,
    'estimated_cost', v_estimated,
    'po_cost', v_po_cost,
    'po_count', v_po_count,
    'job_cost', v_job_cost,
    'other_cost', v_other,
    'actual_cost', v_actual,
    'estimated_profit', case when v_estimated is null then null else v_subtotal - v_estimated end,
    'actual_profit', v_subtotal - v_actual
  );
end;
$fn$;

-- Backup / restore: the new table must be restorable
do $patch$
declare
  v_def text;
  v_new text;
begin
  select pg_get_functiondef('public._fn_restore_pk_columns(text)'::regprocedure) into v_def;
  if v_def like '%order_cost_entries%' then
    return;
  end if;
  v_new := replace(v_def, 'else null', E'when ''order_cost_entries'' then array[''id'']\n    else null');
  if v_new = v_def then
    raise exception '_fn_restore_pk_columns patch did not apply';
  end if;
  execute v_new;
end
$patch$;
