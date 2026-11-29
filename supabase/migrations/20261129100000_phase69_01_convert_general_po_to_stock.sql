-- Phase 69.01: move a received General Purchase Order into stock (Owner only).
--
-- A PO saved as "General" books the receiving as an expense (Dr 5800 / Dr 1400 input tax / Cr 2100 payable) and puts
-- nothing in stock. When the material should have gone to stock, this function, in one transaction and for one PO:
--   1. reverses each GRN's expense journal (a new opposite entry, the original stays),
--   2. puts the received quantities into the chosen warehouse (stock ledger, GRN receipts),
--   3. books the stock receipt exactly as a Stock PO does: Dr 1310 Raw Material Inventory / Cr 1330 GRN Clearing,
--   4. sets the PO to Stock (with the warehouse) and the GRNs to that warehouse.
-- The supplier bill then clears 1330 and books input tax and payable, like any Stock PO. Entries carry the GRN's own date.
-- Refused when the PO is not General, is Cancelled, has a supplier bill, has no GRN, or a line has no item.

create or replace function public.fn_convert_general_po_to_stock(p_po_id uuid, p_warehouse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_po record;
  v_grn record;
  v_gl record;
  v_je record;
  v_lines jsonb;
  v_ex_tax numeric;
  v_date date;
  v_grn_count int := 0;
  v_total_ex_tax numeric := 0;
  v_total_qty numeric := 0;
begin
  if not public.is_owner() then
    raise exception 'Only the Owner can change a General Purchase Order to Stock.';
  end if;

  select * into v_po from public.purchase_orders where id = p_po_id for update;
  if v_po.id is null then
    raise exception 'Purchase Order not found.';
  end if;
  if v_po.purchase_type <> 'general' then
    raise exception 'Only a General Purchase Order can be changed to Stock (this one is %).', v_po.purchase_type;
  end if;
  if v_po.status = 'Cancelled' then
    raise exception 'A cancelled Purchase Order cannot be changed.';
  end if;
  if not exists (select 1 from public.warehouses where id = p_warehouse_id and is_active) then
    raise exception 'Choose an active warehouse.';
  end if;
  if exists (select 1 from public.supplier_bills where purchase_order_id = p_po_id and status <> 'Cancelled') then
    raise exception 'This Purchase Order already has a Supplier Bill, so it cannot be changed.';
  end if;
  if not exists (select 1 from public.grns where purchase_order_id = p_po_id) then
    raise exception 'This Purchase Order has no receiving (GRN) yet; change its type when creating or editing it.';
  end if;
  if exists (
    select 1 from public.grn_lines gl join public.grns g on g.id = gl.grn_id
    where g.purchase_order_id = p_po_id and gl.item_id is null
  ) then
    raise exception 'Every line must have an item before it can go to stock.';
  end if;

  for v_grn in select * from public.grns where purchase_order_id = p_po_id order by created_at loop
    v_grn_count := v_grn_count + 1;
    v_date := coalesce((select min(entry_date) from public.journal_entries where source_table = 'grns' and source_id = v_grn.id), v_grn.received_date);

    -- 1. reverse the expense journal(s) this GRN posted (the original stays)
    for v_je in select * from public.journal_entries where source_table = 'grns' and source_id = v_grn.id order by created_at loop
      select jsonb_agg(jsonb_build_object(
               'account_code', ca.code, 'party_id', jl.party_id, 'debit', jl.credit, 'credit', jl.debit,
               'memo', coalesce(jl.memo, '') || ' — reversed') order by jl.id)
        into v_lines
        from public.journal_lines jl join public.chart_of_accounts ca on ca.id = jl.account_id
        where jl.journal_entry_id = v_je.id;
      perform public._fn_post_journal_entry_core(
        v_je.entry_date, 'GRN ' || v_grn.grn_no || ' — General purchase reversed (moved to stock)', 'grns', v_grn.id, v_lines);
    end loop;

    -- 2. stock receipt
    v_ex_tax := 0;
    for v_gl in select * from public.grn_lines where grn_id = v_grn.id order by id loop
      perform public._fn_post_stock_ledger(
        v_gl.item_id, p_warehouse_id, 'GRN', v_gl.this_receipt_qty, v_gl.rate, 'grns', v_grn.id,
        'Moved from General to Stock purchase');
      v_ex_tax := v_ex_tax + round(v_gl.this_receipt_qty * v_gl.rate, 2);
      v_total_qty := v_total_qty + v_gl.this_receipt_qty;
    end loop;

    -- 3. stock journal, as a Stock PO's GRN books it
    if v_ex_tax > 0 then
      perform public._fn_post_journal_entry_core(
        v_date, 'GRN ' || v_grn.grn_no || ' — stock received', 'grns', v_grn.id,
        jsonb_build_array(
          jsonb_build_object('account_code', '1310', 'party_id', null, 'debit', v_ex_tax, 'credit', 0, 'memo', 'Raw Material Inventory'),
          jsonb_build_object('account_code', '1330', 'party_id', v_po.supplier_id, 'debit', 0, 'credit', v_ex_tax, 'memo', 'GRN Clearing')));
    end if;
    v_total_ex_tax := v_total_ex_tax + v_ex_tax;

    update public.grns set warehouse_id = p_warehouse_id where id = v_grn.id;
  end loop;

  -- 4. the PO is a Stock PO now
  update public.purchase_orders set purchase_type = 'stock', warehouse_id = p_warehouse_id where id = p_po_id;

  return jsonb_build_object('po_no', v_po.po_no, 'grns', v_grn_count, 'qty', v_total_qty, 'stock_value_ex_tax', v_total_ex_tax);
end;
$fn$;

revoke all on function public.fn_convert_general_po_to_stock(uuid, uuid) from public, anon;
grant execute on function public.fn_convert_general_po_to_stock(uuid, uuid) to authenticated;
