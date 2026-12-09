-- Phase 73.01: a "heading of the work" on a Sales Order and on a Service Job.
--
-- The client's PO names the final product ("Floor Rehabilitation of Export Examiner Porta Cabin ... Size: 10'X40'")
-- while the order lines carry the Quotation's detailed items with their own amounts. The heading is printed above
-- the lines on the GST Invoice and the Service Invoice (in place of the fixed word MATERIAL / SERVICE REQUIRED when
-- it is written). Text only; no amount, stock or account is touched. Purely additive: two nullable columns and two
-- small functions.

alter table public.sales_orders add column if not exists work_heading text check (work_heading is null or char_length(work_heading) <= 300);
alter table public.service_jobs add column if not exists work_heading text check (work_heading is null or char_length(work_heading) <= 300);

create or replace function public.fn_set_sales_order_heading(p_sales_order_id uuid, p_heading text)
returns void
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_status text;
  v_head text := nullif(btrim(coalesce(p_heading, '')), '');
begin
  if not (public.is_owner() or public.has_role('sales')) then
    raise exception 'Only Owner or Sales can write the heading of a Sales Order.';
  end if;
  if v_head is not null and char_length(v_head) > 300 then
    raise exception 'The heading is too long (300 characters at most).';
  end if;
  select status into v_status from public.sales_orders where id = p_sales_order_id for update;
  if not found then
    raise exception 'Sales Order not found.';
  end if;
  if v_status = 'Cancelled' then
    raise exception 'A cancelled Sales Order cannot be changed.';
  end if;
  update public.sales_orders set work_heading = v_head where id = p_sales_order_id;
end;
$fn$;

create or replace function public.fn_set_service_job_heading(p_service_job_id uuid, p_heading text)
returns void
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_status text;
  v_head text := nullif(btrim(coalesce(p_heading, '')), '');
begin
  if not (public.is_owner() or public.has_role('sales') or public.has_role('accounts')) then
    raise exception 'Only Owner, Sales or Accounts can write the heading of a Service Job.';
  end if;
  if v_head is not null and char_length(v_head) > 300 then
    raise exception 'The heading is too long (300 characters at most).';
  end if;
  select status into v_status from public.service_jobs where id = p_service_job_id for update;
  if not found then
    raise exception 'Service Job not found.';
  end if;
  if v_status = 'Cancelled' then
    raise exception 'A cancelled Service Job cannot be changed.';
  end if;
  update public.service_jobs set work_heading = v_head where id = p_service_job_id;
end;
$fn$;

revoke all on function public.fn_set_sales_order_heading(uuid, text) from public, anon;
revoke all on function public.fn_set_service_job_heading(uuid, text) from public, anon;
grant execute on function public.fn_set_sales_order_heading(uuid, text) to authenticated;
grant execute on function public.fn_set_service_job_heading(uuid, text) to authenticated;
