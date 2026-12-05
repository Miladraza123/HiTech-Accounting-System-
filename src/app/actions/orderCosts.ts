"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { canSeeOrderCost } from "@/lib/orderCostAccess";

type Result = { error: string | null; id?: string };
const NO_PERMISSION: Result = { error: "You don't have permission to perform this action." };

type Owner = { sales_order_id?: string; service_job_id?: string };

function pathFor(o: Owner): string {
  return o.sales_order_id ? `/sales-orders/${o.sales_order_id}` : `/service-jobs/${o.service_job_id}`;
}

/** A manual cost (labour, petrol, ...) against a Sales Order or a Service Job. Costing only: nothing is posted to the accounts. */
export async function addOrderCostAction(input: Owner & { label: string; amount: number; cost_date: string }): Promise<Result> {
  if (!canSeeOrderCost(await getCurrentUser())) return NO_PERMISSION;
  if (!input.sales_order_id === !input.service_job_id) return { error: "Choose the Sales Order or the Service Job." };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("fn_add_order_cost", {
    p_sales_order_id: (input.sales_order_id ?? null) as string,
    p_service_job_id: (input.service_job_id ?? null) as string,
    p_label: input.label,
    p_amount: input.amount,
    p_cost_date: input.cost_date,
  });
  if (error) return { error: error.message };
  revalidatePath(pathFor(input));
  return { error: null, id: data as string };
}

export async function updateOrderCostAction(input: Owner & { id: string; label: string; amount: number; cost_date: string }): Promise<Result> {
  if (!canSeeOrderCost(await getCurrentUser())) return NO_PERMISSION;
  const supabase = await createClient();
  const { error } = await supabase.rpc("fn_update_order_cost", { p_id: input.id, p_label: input.label, p_amount: input.amount, p_cost_date: input.cost_date });
  if (error) return { error: error.message };
  revalidatePath(pathFor(input));
  return { error: null, id: input.id };
}

export async function deleteOrderCostAction(input: Owner & { id: string }): Promise<Result> {
  if (!canSeeOrderCost(await getCurrentUser())) return NO_PERMISSION;
  const supabase = await createClient();
  const { error } = await supabase.rpc("fn_delete_order_cost", { p_id: input.id });
  if (error) return { error: error.message };
  revalidatePath(pathFor(input));
  return { error: null, id: input.id };
}
