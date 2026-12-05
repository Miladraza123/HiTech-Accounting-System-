-- Phase 72.01: the daily backup now carries the Service, dispatch, incoming-document and payment-amendment tables.
--
-- These real business tables were missing from the backup / restore lists: service_jobs, service_deliveries,
-- service_invoices, service_invoice_lines, dispatch_go_aheads, job_material_events, query_assignments,
-- payment_amendments, incoming_documents, incoming_document_attachments and trusted_senders.
-- Left out on purpose: push_subscriptions (device keys), user_invites (invite tokens), system_bootstrap
-- (internal flag), notifications (short-lived alerts).
--
-- 1. The backup bot (roles auditor + backup) could not read four of them: row security returns an EMPTY result,
--    not an error, so the backup would have looked fine while holding nothing. Their read rule gains
--    `or has_role('backup')`, exactly as the other backed-up tables have; nobody else gains anything here
--    except accounts that already hold the backup role.
-- 2. The restore function must know the new tables' keys, or Restore refuses them.

alter policy p_select on public.incoming_documents
  using (public.is_owner() or public.has_role('sales') or public.has_role('backup'));
alter policy p_select on public.incoming_document_attachments
  using (public.is_owner() or public.has_role('sales') or public.has_role('backup'));
alter policy p_select on public.payment_amendments
  using (public.is_owner() or public.has_role('backup'));
alter policy p_select on public.trusted_senders
  using (public.is_owner() or public.has_role('sales') or public.has_role('backup'));

do $patch$
declare
  v_def text;
  v_new text;
  t text;
  v_add text := '';
begin
  select pg_get_functiondef('public._fn_restore_pk_columns(text)'::regprocedure) into v_def;
  foreach t in array array['service_jobs','service_deliveries','service_invoices','service_invoice_lines','dispatch_go_aheads',
                           'job_material_events','query_assignments','payment_amendments','incoming_documents','incoming_document_attachments'] loop
    if v_def not like '%''' || t || '''%' then
      v_add := v_add || format(E'when %L then array[''id'']\n    ', t);
    end if;
  end loop;
  if v_def not like '%''trusted_senders''%' then
    v_add := v_add || E'when ''trusted_senders'' then array[''email'']\n    ';
  end if;
  if v_add = '' then
    return;
  end if;
  v_new := replace(v_def, 'else null', v_add || 'else null');
  if v_new = v_def then
    raise exception '_fn_restore_pk_columns patch did not apply';
  end if;
  execute v_new;
end
$patch$;
