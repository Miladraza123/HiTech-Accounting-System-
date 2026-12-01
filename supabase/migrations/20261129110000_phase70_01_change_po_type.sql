-- Phase 70.01: change a Purchase Order's type before anything has been received.
--
-- A PO saved as General / Stock / Direct by mistake can be switched, but only while it is still untouched:
-- status Confirmed, no GRN, no Supplier Bill. (After receiving, the books already depend on the type;
-- that case goes through fn_convert_general_po_to_stock, an Owner tool.) The same roles that create a PO
-- (Owner, Store) may change it. The change is recorded by the audit trigger on purchase_orders (old -> new).
--   * to Stock:  a warehouse is required;                      the Sales Order link is cleared
--   * to Direct: a Sales Order (material supply, not cancelled/closed) is required; the warehouse is cleared
--   * to General: no warehouse, no Sales Order link

create or replace function public.fn_change_purchase_order_type(
  p_purchase_order_id uuid,
  p_new_type text,
  p_warehouse_id uuid,
  p_linked_sales_order_id uuid
)
returns void
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_po record;
begin
  if not (public.is_owner() or public.has_role('store')) then
    raise exception 'Only Owner or Store can change a Purchase Order''s type.';
  end if;
  if p_new_type not in ('direct', 'stock', 'general') then
    raise exception 'Purchase type is invalid.';
  end if;

  select * into v_po from public.purchase_orders where id = p_purchase_order_id for update;
  if v_po.id is null then
    raise exception 'Purchase Order not found.';
  end if;
  if v_po.purchase_type = p_new_type then
    raise exception 'This Purchase Order is already of this type.';
  end if;
  if v_po.status <> 'Confirmed' then
    raise exception 'The type can only be changed while the Purchase Order is Confirmed (this one is %).', v_po.status;
  end if;
  if exists (select 1 from public.grns where purchase_order_id = p_purchase_order_id) then
    raise exception 'Goods have already been received on this Purchase Order, so its type cannot be changed here.';
  end if;
  if exists (select 1 from public.supplier_bills where purchase_order_id = p_purchase_order_id and status <> 'Cancelled') then
    raise exception 'This Purchase Order already has a Supplier Bill, so its type cannot be changed.';
  end if;

  if p_new_type = 'stock' then
    if p_warehouse_id is null or not exists (select 1 from public.warehouses where id = p_warehouse_id and is_active) then
      raise exception 'Choose an active warehouse for a stock purchase.';
    end if;
    update public.purchase_orders
      set purchase_type = 'stock', warehouse_id = p_warehouse_id, linked_sales_order_id = null
      where id = p_purchase_order_id;
  elsif p_new_type = 'direct' then
    if p_linked_sales_order_id is null
       or not exists (select 1 from public.sales_orders where id = p_linked_sales_order_id and business_line = 'material_supply' and status not in ('Cancelled', 'Closed')) then
      raise exception 'A direct purchase must be linked to an open Material Supply Sales Order.';
    end if;
    update public.purchase_orders
      set purchase_type = 'direct', warehouse_id = null, linked_sales_order_id = p_linked_sales_order_id
      where id = p_purchase_order_id;
  else
    update public.purchase_orders
      set purchase_type = 'general', warehouse_id = null, linked_sales_order_id = null
      where id = p_purchase_order_id;
  end if;
end;
$fn$;

revoke all on function public.fn_change_purchase_order_type(uuid, text, uuid, uuid) from public, anon;
grant execute on function public.fn_change_purchase_order_type(uuid, text, uuid, uuid) to authenticated;
