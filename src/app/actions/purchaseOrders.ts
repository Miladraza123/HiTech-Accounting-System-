"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getCurrentUser, isOwner } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import type { EditedLineInput } from "@/lib/poEdit";

const NO_PERMISSION: ActionResult = { error: "You don't have permission to perform this action." };

export type PurchaseOrderLineInput = {
  item_id?: string;
  description: string;
  ordered_qty: number;
  unit?: string;
  rate: number;
  tax_pct: number;
};

export type ActionResult = { error: string | null; id?: string };

export async function createPurchaseOrderAction(input: {
  supplier_id: string;
  purchase_type: "direct" | "stock" | "general";
  linked_sales_order_id: string | null;
  warehouse_id: string | null;
  expected_delivery: string | null;
  lines: PurchaseOrderLineInput[];
}): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!(await hasPermission(user, "purchase_order.manage"))) return NO_PERMISSION;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("fn_create_purchase_order", {
    p_supplier_id: input.supplier_id,
    p_purchase_type: input.purchase_type,
    p_linked_sales_order_id: input.linked_sales_order_id as string,
    p_warehouse_id: input.warehouse_id as string,
    p_expected_delivery: input.expected_delivery as string,
    p_lines: input.lines,
  });
  if (error) return { error: error.message };
  revalidatePath("/purchase-orders");
  return { error: null, id: data as string };
}

// Switch an untouched Confirmed PO (nothing received, nothing billed) between General / Stock / Direct.
export async function changePurchaseOrderTypeAction(input: {
  purchase_order_id: string;
  new_type: "direct" | "stock" | "general";
  warehouse_id: string | null;
  linked_sales_order_id: string | null;
}): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!(await hasPermission(user, "purchase_order.manage"))) return NO_PERMISSION;

  const supabase = await createClient();
  const { error } = await supabase.rpc("fn_change_purchase_order_type", {
    p_purchase_order_id: input.purchase_order_id,
    p_new_type: input.new_type,
    p_warehouse_id: input.warehouse_id as string,
    p_linked_sales_order_id: input.linked_sales_order_id as string,
  });
  if (error) return { error: error.message };
  revalidatePath(`/purchase-orders/${input.purchase_order_id}`);
  revalidatePath("/purchase-orders");
  return { error: null, id: input.purchase_order_id };
}

export async function cancelPurchaseOrderAction(purchaseOrderId: string, reason: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!isOwner(user)) return NO_PERMISSION;

  const supabase = await createClient();
  const { error } = await supabase.rpc("fn_cancel_purchase_order", {
    p_purchase_order_id: purchaseOrderId,
    p_reason: reason,
  });
  revalidatePath(`/purchase-orders/${purchaseOrderId}`);
  revalidatePath("/purchase-orders");
  return { error: error?.message ?? null };
}

// For a PO that will never receive the rest of its ordered qty (e.g.
// natural weight tolerance on raw material — 2000kg ordered, 1998kg
// actually received) — marks it done without waiting for an exact match,
// instead of it sitting at "Partially Received" (and in the Purchase
// Pending Report) forever.
export async function closePurchaseOrderAction(purchaseOrderId: string, reason: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!isOwner(user)) return NO_PERMISSION;

  const supabase = await createClient();
  const { error } = await supabase.rpc("fn_close_purchase_order", {
    p_purchase_order_id: purchaseOrderId,
    p_reason: reason,
  });
  revalidatePath(`/purchase-orders/${purchaseOrderId}`);
  revalidatePath("/purchase-orders");
  return { error: error?.message ?? null };
}

export type GrnLineInput = { po_line_id: string; this_receipt_qty: number; item_id?: string };

export async function createGrnAction(input: {
  supplier_id: string;
  purchase_order_id: string;
  received_date: string;
  warehouse_id: string | null;
  remarks: string | null;
  lines: GrnLineInput[];
}): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!(await hasPermission(user, "purchase_order.manage"))) return NO_PERMISSION;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("fn_create_grn", {
    p_supplier_id: input.supplier_id,
    p_purchase_order_id: input.purchase_order_id,
    p_received_date: input.received_date,
    p_warehouse_id: input.warehouse_id as string,
    p_remarks: input.remarks as string,
    p_lines: input.lines,
  });
  revalidatePath(`/purchase-orders/${input.purchase_order_id}`);
  revalidatePath("/inventory");
  if (error) return { error: error.message };
  return { error: null, id: data as string };
}

export async function editPurchaseOrderAction(input: {
  purchase_order_id: string;
  expected_revision: number;
  supplier_id: string;
  warehouse_id: string | null;
  expected_delivery: string | null;
  reason: string;
  lines: EditedLineInput[];
}): Promise<ActionResult & { revision?: number }> {
  const user = await getCurrentUser();
  if (!(await hasPermission(user, "purchase_order.manage"))) return NO_PERMISSION;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("fn_edit_purchase_order", {
    p_purchase_order_id: input.purchase_order_id,
    p_expected_revision: input.expected_revision,
    p_supplier_id: input.supplier_id,
    p_warehouse_id: input.warehouse_id as string,
    p_expected_delivery: input.expected_delivery as string,
    p_lines: input.lines,
    p_reason: input.reason,
  });
  if (error) return { error: error.message };
  revalidatePath(`/purchase-orders/${input.purchase_order_id}`);
  revalidatePath("/purchase-orders");
  return { error: null, id: input.purchase_order_id, revision: data as number };
}
