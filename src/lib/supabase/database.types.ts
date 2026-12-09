export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      activity_timeline: {
        Row: {
          actor_id: string | null
          at: string
          event_type: string
          id: string
          next_followup_at: string | null
          note: string | null
          owner_id: string
          owner_table: string
        }
        Insert: {
          actor_id?: string | null
          at?: string
          event_type: string
          id?: string
          next_followup_at?: string | null
          note?: string | null
          owner_id: string
          owner_table: string
        }
        Update: {
          actor_id?: string | null
          at?: string
          event_type?: string
          id?: string
          next_followup_at?: string | null
          note?: string | null
          owner_id?: string
          owner_table?: string
        }
        Relationships: []
      }
      attachments: {
        Row: {
          file_path: string
          file_type: string | null
          id: string
          label: string | null
          owner_id: string
          owner_table: string
          uploaded_at: string
          uploaded_by: string | null
        }
        Insert: {
          file_path: string
          file_type?: string | null
          id?: string
          label?: string | null
          owner_id: string
          owner_table: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          file_path?: string
          file_type?: string | null
          id?: string
          label?: string | null
          owner_id?: string
          owner_table?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          at: string
          field: string | null
          id: number
          new_value: string | null
          old_value: string | null
          row_id: string | null
          table_name: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          at?: string
          field?: string | null
          id?: never
          new_value?: string | null
          old_value?: string | null
          row_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          at?: string
          field?: string | null
          id?: never
          new_value?: string | null
          old_value?: string | null
          row_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          account_name: string
          account_number: string | null
          bank_name: string | null
          branch: string | null
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          account_name: string
          account_number?: string | null
          bank_name?: string | null
          branch?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          account_name?: string
          account_number?: string | null
          bank_name?: string | null
          branch?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      chart_of_accounts: {
        Row: {
          account_type: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          is_system: boolean
          name: string
          parent_id: string | null
          updated_at: string
        }
        Insert: {
          account_type: string
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          name: string
          parent_id?: string | null
          updated_at?: string
        }
        Update: {
          account_type?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          name?: string
          parent_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chart_of_accounts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chart_of_accounts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "trial_balance"
            referencedColumns: ["account_id"]
          },
        ]
      }
      company: {
        Row: {
          print_tagline: string | null
          address: string | null
          base_currency: string
          created_at: string
          default_sales_tax_pct: number
          email: string | null
          email2: string | null
          fiscal_year_start_month: number
          gst_invoice_note: string | null
          id: string
          legal_name: string
          letterhead_footer_path: string | null
          letterhead_header_path: string | null
          logo_path: string | null
          ntn: string | null
          period_lock_date: string | null
          phone: string | null
          phone2: string | null
          province: string | null
          service_invoice_note: string | null
          short_code: string | null
          signatory_name: string | null
          signature_path: string | null
          stamp_path: string | null
          strn: string | null
          updated_at: string
        }
        Insert: {
          print_tagline?: string | null
          address?: string | null
          base_currency?: string
          created_at?: string
          default_sales_tax_pct?: number
          email?: string | null
          email2?: string | null
          fiscal_year_start_month?: number
          gst_invoice_note?: string | null
          id?: string
          legal_name: string
          letterhead_footer_path?: string | null
          letterhead_header_path?: string | null
          logo_path?: string | null
          ntn?: string | null
          period_lock_date?: string | null
          phone?: string | null
          phone2?: string | null
          province?: string | null
          service_invoice_note?: string | null
          short_code?: string | null
          signatory_name?: string | null
          signature_path?: string | null
          stamp_path?: string | null
          strn?: string | null
          updated_at?: string
        }
        Update: {
          print_tagline?: string | null
          address?: string | null
          base_currency?: string
          created_at?: string
          default_sales_tax_pct?: number
          email?: string | null
          email2?: string | null
          fiscal_year_start_month?: number
          gst_invoice_note?: string | null
          id?: string
          legal_name?: string
          letterhead_footer_path?: string | null
          letterhead_header_path?: string | null
          logo_path?: string | null
          ntn?: string | null
          period_lock_date?: string | null
          phone?: string | null
          phone2?: string | null
          province?: string | null
          service_invoice_note?: string | null
          short_code?: string | null
          signatory_name?: string | null
          signature_path?: string | null
          stamp_path?: string | null
          strn?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_province_fkey"
            columns: ["province"]
            isOneToOne: false
            referencedRelation: "provinces"
            referencedColumns: ["code"]
          },
        ]
      }
      contra_transfers: {
        Row: {
          amount: number
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          from_bank_account_id: string | null
          from_petty_cash_fund_id: string | null
          from_type: string
          id: string
          journal_entry_id: string | null
          notes: string | null
          status: string
          to_bank_account_id: string | null
          to_petty_cash_fund_id: string | null
          to_type: string
          transfer_date: string
          transfer_no: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          amount: number
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          from_bank_account_id?: string | null
          from_petty_cash_fund_id?: string | null
          from_type: string
          id?: string
          journal_entry_id?: string | null
          notes?: string | null
          status?: string
          to_bank_account_id?: string | null
          to_petty_cash_fund_id?: string | null
          to_type: string
          transfer_date?: string
          transfer_no: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          amount?: number
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          from_bank_account_id?: string | null
          from_petty_cash_fund_id?: string | null
          from_type?: string
          id?: string
          journal_entry_id?: string | null
          notes?: string | null
          status?: string
          to_bank_account_id?: string | null
          to_petty_cash_fund_id?: string | null
          to_type?: string
          transfer_date?: string
          transfer_no?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contra_transfers_from_bank_account_id_fkey"
            columns: ["from_bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "contra_transfers_from_bank_account_id_fkey"
            columns: ["from_bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contra_transfers_from_petty_cash_fund_id_fkey"
            columns: ["from_petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "contra_transfers_from_petty_cash_fund_id_fkey"
            columns: ["from_petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contra_transfers_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contra_transfers_to_bank_account_id_fkey"
            columns: ["to_bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "contra_transfers_to_bank_account_id_fkey"
            columns: ["to_bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contra_transfers_to_petty_cash_fund_id_fkey"
            columns: ["to_petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "contra_transfers_to_petty_cash_fund_id_fkey"
            columns: ["to_petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_snapshots: {
        Row: {
          bank_balance: number
          cash_in_hand: number
          collections_today: number
          expenses_today: number
          generated_at: string
          generated_by: string | null
          id: string
          payments_today: number
          petty_cash_balance: number
          sales_today: number
          snapshot_date: string
          stock_value: number
          total_ap_outstanding: number
          total_ar_outstanding: number
        }
        Insert: {
          bank_balance?: number
          cash_in_hand?: number
          collections_today?: number
          expenses_today?: number
          generated_at?: string
          generated_by?: string | null
          id?: string
          payments_today?: number
          petty_cash_balance?: number
          sales_today?: number
          snapshot_date: string
          stock_value?: number
          total_ap_outstanding?: number
          total_ar_outstanding?: number
        }
        Update: {
          bank_balance?: number
          cash_in_hand?: number
          collections_today?: number
          expenses_today?: number
          generated_at?: string
          generated_by?: string | null
          id?: string
          payments_today?: number
          petty_cash_balance?: number
          sales_today?: number
          snapshot_date?: string
          stock_value?: number
          total_ap_outstanding?: number
          total_ar_outstanding?: number
        }
        Relationships: []
      }
      delivery_challan_lines: {
        Row: {
          remarks: string | null
          print_description: string | null
          dc_id: string
          delivered_qty: number
          description: string
          id: string
          issue_from_stock: boolean
          item_id: string | null
          sales_order_line_id: string
          sort_order: number
          stock_qty: number | null
          unit: string | null
        }
        Insert: {
          remarks?: string | null
          print_description?: string | null
          dc_id: string
          delivered_qty: number
          description: string
          id?: string
          issue_from_stock?: boolean
          item_id?: string | null
          sales_order_line_id: string
          sort_order?: number
          stock_qty?: number | null
          unit?: string | null
        }
        Update: {
          remarks?: string | null
          print_description?: string | null
          dc_id?: string
          delivered_qty?: number
          description?: string
          id?: string
          issue_from_stock?: boolean
          item_id?: string | null
          sales_order_line_id?: string
          sort_order?: number
          stock_qty?: number | null
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_challan_lines_dc_id_fkey"
            columns: ["dc_id"]
            isOneToOne: false
            referencedRelation: "delivery_challans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challan_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challan_lines_sales_order_line_id_fkey"
            columns: ["sales_order_line_id"]
            isOneToOne: false
            referencedRelation: "sales_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challan_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      delivery_challans: {
        Row: {
          project: string | null
          ref_no: string | null
          acceptance_status: string
          accepted_at: string | null
          accepted_by_name: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          dc_no: string
          delivery_date: string
          dispute_note: string | null
          driver_name: string | null
          id: string
          party_id: string
          remarks: string | null
          row_version: number
          sales_order_id: string
          status: string
          updated_at: string
          updated_by: string | null
          vehicle_no: string | null
          warehouse_id: string
        }
        Insert: {
          project?: string | null
          ref_no?: string | null
          acceptance_status?: string
          accepted_at?: string | null
          accepted_by_name?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          dc_no: string
          delivery_date?: string
          dispute_note?: string | null
          driver_name?: string | null
          id?: string
          party_id: string
          remarks?: string | null
          row_version?: number
          sales_order_id: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
          warehouse_id: string
        }
        Update: {
          project?: string | null
          ref_no?: string | null
          acceptance_status?: string
          accepted_at?: string | null
          accepted_by_name?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          dc_no?: string
          delivery_date?: string
          dispute_note?: string | null
          driver_name?: string | null
          id?: string
          party_id?: string
          remarks?: string | null
          row_version?: number
          sales_order_id?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_challans_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challans_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challans_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatch_go_aheads: {
        Row: {
          accepted_at: string | null
          completed_at: string | null
          created_at: string
          delivery_challan_id: string
          given_by: string
          given_to: string
          id: string
          status: string
        }
        Insert: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string
          delivery_challan_id: string
          given_by: string
          given_to: string
          id?: string
          status?: string
        }
        Update: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string
          delivery_challan_id?: string
          given_by?: string
          given_to?: string
          id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_go_aheads_delivery_challan_id_fkey"
            columns: ["delivery_challan_id"]
            isOneToOne: false
            referencedRelation: "delivery_challans"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_heads: {
        Row: {
          account_code: string
          code: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          account_code: string
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          account_code?: string
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_heads_account_code_fkey"
            columns: ["account_code"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "expense_heads_account_code_fkey"
            columns: ["account_code"]
            isOneToOne: false
            referencedRelation: "trial_balance"
            referencedColumns: ["code"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          bank_account_id: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          department: string | null
          description: string | null
          expense_date: string
          expense_head_id: string
          expense_no: string
          fuel_litres: number | null
          fuel_rate: number | null
          id: string
          job_id: string | null
          odometer_reading: number | null
          payment_source: string
          petty_cash_fund_id: string | null
          responsible_user_id: string | null
          settlement_status: string
          status: string
          updated_at: string
          updated_by: string | null
          vehicle_id: string | null
        }
        Insert: {
          amount: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          description?: string | null
          expense_date?: string
          expense_head_id: string
          expense_no: string
          fuel_litres?: number | null
          fuel_rate?: number | null
          id?: string
          job_id?: string | null
          odometer_reading?: number | null
          payment_source: string
          petty_cash_fund_id?: string | null
          responsible_user_id?: string | null
          settlement_status?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string | null
        }
        Update: {
          amount?: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          description?: string | null
          expense_date?: string
          expense_head_id?: string
          expense_no?: string
          fuel_litres?: number | null
          fuel_rate?: number | null
          id?: string
          job_id?: string | null
          odometer_reading?: number | null
          payment_source?: string
          petty_cash_fund_id?: string | null
          responsible_user_id?: string | null
          settlement_status?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "expenses_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_expense_head_id_fkey"
            columns: ["expense_head_id"]
            isOneToOne: false
            referencedRelation: "expense_heads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "expenses_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "expenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicle_expense_summary"
            referencedColumns: ["vehicle_id"]
          },
          {
            foreignKeyName: "expenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      grn_lines: {
        Row: {
          grn_id: string
          id: string
          item_id: string | null
          ordered_qty: number
          po_line_id: string
          previously_received_qty: number
          rate: number
          short_excess_qty: number | null
          tax_pct: number
          this_receipt_qty: number
          total_received_qty: number | null
          unit: string | null
        }
        Insert: {
          grn_id: string
          id?: string
          item_id?: string | null
          ordered_qty: number
          po_line_id: string
          previously_received_qty?: number
          rate: number
          short_excess_qty?: number | null
          tax_pct?: number
          this_receipt_qty: number
          total_received_qty?: number | null
          unit?: string | null
        }
        Update: {
          grn_id?: string
          id?: string
          item_id?: string | null
          ordered_qty?: number
          po_line_id?: string
          previously_received_qty?: number
          rate?: number
          short_excess_qty?: number | null
          tax_pct?: number
          this_receipt_qty?: number
          total_received_qty?: number | null
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grn_lines_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "grns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grn_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grn_lines_po_line_id_fkey"
            columns: ["po_line_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      grns: {
        Row: {
          created_at: string
          created_by: string | null
          grn_no: string
          id: string
          purchase_order_id: string
          received_date: string
          remarks: string | null
          supplier_id: string
          warehouse_id: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          grn_no: string
          id?: string
          purchase_order_id: string
          received_date?: string
          remarks?: string | null
          supplier_id: string
          warehouse_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          grn_no?: string
          id?: string
          purchase_order_id?: string
          received_date?: string
          remarks?: string | null
          supplier_id?: string
          warehouse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grns_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grns_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grns_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_advance_recoveries: {
        Row: {
          advance_id: string
          amount: number
          id: string
          line_id: string
        }
        Insert: {
          advance_id: string
          amount: number
          id?: string
          line_id: string
        }
        Update: {
          advance_id?: string
          amount?: number
          id?: string
          line_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_advance_recoveries_advance_id_fkey"
            columns: ["advance_id"]
            isOneToOne: false
            referencedRelation: "hr_advance_balances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advance_recoveries_advance_id_fkey"
            columns: ["advance_id"]
            isOneToOne: false
            referencedRelation: "hr_advances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advance_recoveries_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "hr_salary_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_advances: {
        Row: {
          advance_date: string
          advance_no: string
          amount: number
          bank_account_id: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          employee_id: string
          id: string
          installment: number
          journal_entry_id: string | null
          note: string | null
          payment_source: string
          petty_cash_fund_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          advance_date: string
          advance_no: string
          amount: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          employee_id: string
          id?: string
          installment: number
          journal_entry_id?: string | null
          note?: string | null
          payment_source: string
          petty_cash_fund_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          advance_date?: string
          advance_no?: string
          amount?: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          employee_id?: string
          id?: string
          installment?: number
          journal_entry_id?: string | null
          note?: string | null
          payment_source?: string
          petty_cash_fund_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_advances_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "hr_advances_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_advances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "hr_advances_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_attendance: {
        Row: {
          check_in: string | null
          check_out: string | null
          created_at: string
          created_by: string | null
          employee_id: string
          extra_pairs: Json
          id: string
          leave_fraction: number | null
          leave_type_id: string | null
          mark: string
          note: string | null
          updated_at: string
          updated_by: string | null
          work_date: string
        }
        Insert: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          created_by?: string | null
          employee_id: string
          extra_pairs?: Json
          id?: string
          leave_fraction?: number | null
          leave_type_id?: string | null
          mark: string
          note?: string | null
          updated_at?: string
          updated_by?: string | null
          work_date: string
        }
        Update: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string
          created_by?: string | null
          employee_id?: string
          extra_pairs?: Json
          id?: string
          leave_fraction?: number | null
          leave_type_id?: string | null
          mark?: string
          note?: string | null
          updated_at?: string
          updated_by?: string | null
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_attendance_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_attendance_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_attendance_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "hr_leave_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_attendance_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_attendance_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hr_employee_terms: {
        Row: {
          created_at: string
          created_by: string | null
          effective_from: string
          employee_id: string
          employee_type: string
          id: string
          monthly_salary: number | null
          policy_group_id: string
          reason: string | null
          rule_overrides: Json
          wage_basis: string | null
          wage_rate: number | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_from: string
          employee_id: string
          employee_type: string
          id?: string
          monthly_salary?: number | null
          policy_group_id: string
          reason?: string | null
          rule_overrides?: Json
          wage_basis?: string | null
          wage_rate?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          employee_id?: string
          employee_type?: string
          id?: string
          monthly_salary?: number | null
          policy_group_id?: string
          reason?: string | null
          rule_overrides?: Json
          wage_basis?: string | null
          wage_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_employee_terms_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employee_terms_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_employee_terms_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employee_terms_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employee_terms_policy_group_id_fkey"
            columns: ["policy_group_id"]
            isOneToOne: false
            referencedRelation: "hr_policy_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_employees: {
        Row: {
          address: string | null
          cnic: string | null
          code: string
          created_at: string
          created_by: string | null
          department: string | null
          designation: string | null
          father_name: string | null
          full_name: string
          id: string
          join_date: string
          leave_date: string | null
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          cnic?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          department?: string | null
          designation?: string | null
          father_name?: string | null
          full_name: string
          id?: string
          join_date: string
          leave_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          cnic?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          department?: string | null
          designation?: string | null
          father_name?: string | null
          full_name?: string
          id?: string
          join_date?: string
          leave_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_employees_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employees_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hr_fixed_charges: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          employee_id: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          employee_id: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          employee_id?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_fixed_charges_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_holidays: {
        Row: {
          created_at: string
          created_by: string | null
          holiday_date: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          holiday_date: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          holiday_date?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_holidays_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_holidays_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hr_leave_types: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          is_paid: boolean
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          is_paid: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          is_paid?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_leave_types_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_leave_types_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hr_policy_groups: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_policy_groups_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_policy_groups_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hr_policy_versions: {
        Row: {
          created_at: string
          created_by: string | null
          effective_from: string
          group_id: string
          id: string
          reason: string | null
          rules: Json
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_from: string
          group_id: string
          id?: string
          reason?: string | null
          rules: Json
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          group_id?: string
          id?: string
          reason?: string | null
          rules?: Json
        }
        Relationships: [
          {
            foreignKeyName: "hr_policy_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_policy_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_policy_versions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "hr_policy_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_salary_days: {
        Row: {
          employee_id: string
          id: string
          policy_group_id: string | null
          sheet_id: string
          work_date: string
        }
        Insert: {
          employee_id: string
          id?: string
          policy_group_id?: string | null
          sheet_id: string
          work_date: string
        }
        Update: {
          employee_id?: string
          id?: string
          policy_group_id?: string | null
          sheet_id?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_salary_days_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_days_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_days_policy_group_id_fkey"
            columns: ["policy_group_id"]
            isOneToOne: false
            referencedRelation: "hr_policy_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_days_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "hr_salary_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_salary_line_charges: {
        Row: {
          amount: number
          created_at: string
          id: string
          line_id: string
          name: string
          note: string | null
          source_amount: number | null
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          line_id: string
          name: string
          note?: string | null
          source_amount?: number | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          line_id?: string
          name?: string
          note?: string | null
          source_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_salary_line_charges_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "hr_salary_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_salary_lines: {
        Row: {
          absent_days: number
          adjustment_note: string | null
          advance_recovery: number
          base_pay: number
          bonus: number
          charges_loaded: boolean
          days: Json
          days_count: number
          early_deduction: number
          employee_id: string
          employee_type: string
          fixed_charges_total: number
          gross: number
          id: string
          late_count: number
          late_deduction: number
          net: number
          ot_minutes: number
          ot_pay: number
          other_deduction: number
          paid_leave_days: number
          pay_basis: string
          present_days: number
          rate: number
          sandwich_days: number
          sandwich_deduction: number
          sheet_id: string
          unpaid_leave_days: number
          working_days: number
        }
        Insert: {
          absent_days?: number
          adjustment_note?: string | null
          advance_recovery?: number
          base_pay?: number
          bonus?: number
          charges_loaded?: boolean
          days?: Json
          days_count?: number
          early_deduction?: number
          employee_id: string
          employee_type: string
          fixed_charges_total?: number
          gross?: number
          id?: string
          late_count?: number
          late_deduction?: number
          net?: number
          ot_minutes?: number
          ot_pay?: number
          other_deduction?: number
          paid_leave_days?: number
          pay_basis: string
          present_days?: number
          rate?: number
          sandwich_days?: number
          sandwich_deduction?: number
          sheet_id: string
          unpaid_leave_days?: number
          working_days?: number
        }
        Update: {
          absent_days?: number
          adjustment_note?: string | null
          advance_recovery?: number
          base_pay?: number
          bonus?: number
          charges_loaded?: boolean
          days?: Json
          days_count?: number
          early_deduction?: number
          employee_id?: string
          employee_type?: string
          fixed_charges_total?: number
          gross?: number
          id?: string
          late_count?: number
          late_deduction?: number
          net?: number
          ot_minutes?: number
          ot_pay?: number
          other_deduction?: number
          paid_leave_days?: number
          pay_basis?: string
          present_days?: number
          rate?: number
          sandwich_days?: number
          sandwich_deduction?: number
          sheet_id?: string
          unpaid_leave_days?: number
          working_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "hr_salary_lines_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_lines_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_lines_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "hr_salary_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_salary_sheets: {
        Row: {
          advance_total: number
          bank_account_id: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          finalized_at: string | null
          finalized_by: string | null
          gross_total: number
          id: string
          journal_entry_id: string | null
          kind: string
          net_total: number
          note: string | null
          paid_on: string | null
          payment_journal_entry_id: string | null
          payment_source: string | null
          period_from: string
          period_to: string
          petty_cash_fund_id: string | null
          sheet_no: string
          status: string
          updated_at: string
          wager_cycle: string | null
        }
        Insert: {
          advance_total?: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          finalized_at?: string | null
          finalized_by?: string | null
          gross_total?: number
          id?: string
          journal_entry_id?: string | null
          kind: string
          net_total?: number
          note?: string | null
          paid_on?: string | null
          payment_journal_entry_id?: string | null
          payment_source?: string | null
          period_from: string
          period_to: string
          petty_cash_fund_id?: string | null
          sheet_no: string
          status?: string
          updated_at?: string
          wager_cycle?: string | null
        }
        Update: {
          advance_total?: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          finalized_at?: string | null
          finalized_by?: string | null
          gross_total?: number
          id?: string
          journal_entry_id?: string | null
          kind?: string
          net_total?: number
          note?: string | null
          paid_on?: string | null
          payment_journal_entry_id?: string | null
          payment_source?: string | null
          period_from?: string
          period_to?: string
          petty_cash_fund_id?: string | null
          sheet_no?: string
          status?: string
          updated_at?: string
          wager_cycle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_salary_sheets_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_finalized_by_fkey"
            columns: ["finalized_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_finalized_by_fkey"
            columns: ["finalized_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_payment_journal_entry_id_fkey"
            columns: ["payment_journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "hr_salary_sheets_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_settings: {
        Row: {
          id: string
          salary_journal_enabled: boolean
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: string
          salary_journal_enabled?: boolean
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          salary_journal_enabled?: boolean
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      import_batches: {
        Row: {
          committed_at: string | null
          created_at: string
          entity_type: string
          error_report: Json | null
          id: string
          row_count: number
          source_file_path: string | null
          status: string
          uploaded_by: string | null
        }
        Insert: {
          committed_at?: string | null
          created_at?: string
          entity_type: string
          error_report?: Json | null
          id?: string
          row_count?: number
          source_file_path?: string | null
          status?: string
          uploaded_by?: string | null
        }
        Update: {
          committed_at?: string | null
          created_at?: string
          entity_type?: string
          error_report?: Json | null
          id?: string
          row_count?: number
          source_file_path?: string | null
          status?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      incoming_document_attachments: {
        Row: {
          content_type: string | null
          created_at: string
          file_name: string
          id: string
          incoming_document_id: string
          size_bytes: number | null
          storage_path: string
        }
        Insert: {
          content_type?: string | null
          created_at?: string
          file_name: string
          id?: string
          incoming_document_id: string
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          content_type?: string | null
          created_at?: string
          file_name?: string
          id?: string
          incoming_document_id?: string
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "incoming_document_attachments_incoming_document_id_fkey"
            columns: ["incoming_document_id"]
            isOneToOne: false
            referencedRelation: "incoming_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      incoming_documents: {
        Row: {
          agent_message_id: string | null
          ai_data: Json | null
          ai_needs_review: boolean
          body_text: string | null
          converted_query_id: string | null
          converted_sales_order_id: string | null
          created_at: string
          doc_type: string | null
          from_address: string | null
          id: string
          received_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          sender_email: string | null
          sender_name: string | null
          sender_trust: string
          source: string
          status: string
          subject: string | null
        }
        Insert: {
          agent_message_id?: string | null
          ai_data?: Json | null
          ai_needs_review?: boolean
          body_text?: string | null
          converted_query_id?: string | null
          converted_sales_order_id?: string | null
          created_at?: string
          doc_type?: string | null
          from_address?: string | null
          id?: string
          received_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sender_trust?: string
          source?: string
          status?: string
          subject?: string | null
        }
        Update: {
          agent_message_id?: string | null
          ai_data?: Json | null
          ai_needs_review?: boolean
          body_text?: string | null
          converted_query_id?: string | null
          converted_sales_order_id?: string | null
          created_at?: string
          doc_type?: string | null
          from_address?: string | null
          id?: string
          received_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sender_trust?: string
          source?: string
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incoming_documents_converted_query_id_fkey"
            columns: ["converted_query_id"]
            isOneToOne: false
            referencedRelation: "queries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incoming_documents_converted_sales_order_id_fkey"
            columns: ["converted_sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_lines: {
        Row: {
          amount: number | null
          description: string
          hs_code: string | null
          id: string
          invoice_id: string
          item_id: string | null
          qty: number
          rate: number
          returned_qty: number
          sales_order_line_id: string
          sort_order: number
          tax_pct: number
          unit: string | null
        }
        Insert: {
          amount?: number | null
          description: string
          hs_code?: string | null
          id?: string
          invoice_id: string
          item_id?: string | null
          qty: number
          rate?: number
          returned_qty?: number
          sales_order_line_id: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
        }
        Update: {
          amount?: number | null
          description?: string
          hs_code?: string | null
          id?: string
          invoice_id?: string
          item_id?: string | null
          qty?: number
          rate?: number
          returned_qty?: number
          sales_order_line_id?: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_outstanding"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_sales_order_line_id_fkey"
            columns: ["sales_order_line_id"]
            isOneToOne: false
            referencedRelation: "sales_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      invoices: {
        Row: {
          cancel_reason: string | null
          created_at: string
          contact_person: string | null
          created_by: string | null
          dc_refs: string | null
          due_date: string | null
          grand_total: number
          id: string
          invoice_date: string
          invoice_no: string
          party_id: string
          payment_terms: string | null
          print_note: string | null
          row_version: number
          sales_order_id: string
          status: string
          subtotal: number
          tax_total: number
          total_weight: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          contact_person?: string | null
          created_by?: string | null
          dc_refs?: string | null
          due_date?: string | null
          grand_total?: number
          id?: string
          invoice_date?: string
          invoice_no: string
          party_id: string
          payment_terms?: string | null
          print_note?: string | null
          row_version?: number
          sales_order_id: string
          status?: string
          subtotal?: number
          tax_total?: number
          total_weight?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          contact_person?: string | null
          created_by?: string | null
          dc_refs?: string | null
          due_date?: string | null
          grand_total?: number
          id?: string
          invoice_date?: string
          invoice_no?: string
          party_id?: string
          payment_terms?: string | null
          print_note?: string | null
          row_version?: number
          sales_order_id?: string
          status?: string
          subtotal?: number
          tax_total?: number
          total_weight?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      item_alt_units: {
        Row: {
          created_at: string
          created_by: string | null
          factor: number
          id: string
          is_active: boolean
          item_id: string
          unit: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          factor: number
          id?: string
          is_active?: boolean
          item_id: string
          unit: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          factor?: number
          id?: string
          is_active?: boolean
          item_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "item_alt_units_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "item_alt_units_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      items: {
        Row: {
          base_unit: string
          category: string | null
          created_at: string
          description: string
          hs_code: string | null
          id: string
          is_active: boolean
          is_stocked: boolean
          item_code: string
          reorder_level: number | null
          spec: string | null
          standard_cost: number
          tax_category: string
          updated_at: string
        }
        Insert: {
          base_unit: string
          category?: string | null
          created_at?: string
          description: string
          hs_code?: string | null
          id?: string
          is_active?: boolean
          is_stocked?: boolean
          item_code: string
          reorder_level?: number | null
          spec?: string | null
          standard_cost?: number
          tax_category?: string
          updated_at?: string
        }
        Update: {
          base_unit?: string
          category?: string | null
          created_at?: string
          description?: string
          hs_code?: string | null
          id?: string
          is_active?: boolean
          is_stocked?: boolean
          item_code?: string
          reorder_level?: number | null
          spec?: string | null
          standard_cost?: number
          tax_category?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "items_base_unit_fkey"
            columns: ["base_unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      job_cost_ledger: {
        Row: {
          amount: number
          cost_type: string
          created_at: string
          created_by: string | null
          id: string
          item_id: string | null
          job_id: string
          memo: string | null
          qty: number | null
          ref_id: string | null
          ref_table: string | null
        }
        Insert: {
          amount: number
          cost_type: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string | null
          job_id: string
          memo?: string | null
          qty?: number | null
          ref_id?: string | null
          ref_table?: string | null
        }
        Update: {
          amount?: number
          cost_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string | null
          job_id?: string
          memo?: string | null
          qty?: number | null
          ref_id?: string | null
          ref_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_cost_ledger_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_cost_ledger_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_material_events: {
        Row: {
          created_at: string
          created_by: string | null
          event_type: string
          id: string
          item_id: string
          job_id: string
          qty: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          event_type: string
          id: string
          item_id: string
          job_id: string
          qty: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_type?: string
          id?: string
          item_id?: string
          job_id?: string
          qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "job_material_events_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_material_events_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_custom_materials: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          job_id: string
          name: string
          required_qty: number
          sort_order: number
          unit: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          job_id: string
          name: string
          required_qty: number
          sort_order?: number
          unit?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          job_id?: string
          name?: string
          required_qty?: number
          sort_order?: number
          unit?: string | null
        }
        Relationships: [
          { foreignKeyName: "job_custom_materials_job_id_fkey", columns: ["job_id"], isOneToOne: false, referencedRelation: "jobs", referencedColumns: ["id"] },
        ]
      }
      job_material_requirements: {
        Row: {
          id: string
          issued_qty: number
          item_id: string
          job_id: string
          required_qty: number
          reserved_qty: number
          returned_qty: number
          source: string
          unit: string | null
        }
        Insert: {
          id?: string
          issued_qty?: number
          item_id: string
          job_id: string
          required_qty: number
          reserved_qty?: number
          returned_qty?: number
          source?: string
          unit?: string | null
        }
        Update: {
          id?: string
          issued_qty?: number
          item_id?: string
          job_id?: string
          required_qty?: number
          reserved_qty?: number
          returned_qty?: number
          source?: string
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_material_requirements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_material_requirements_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_material_requirements_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      jobs: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          job_no: string
          job_qty: number
          notes: string | null
          product_template_id: string | null
          progress_pct: number
          required_delivery_date: string | null
          responsible_user_id: string | null
          row_version: number
          sales_order_id: string
          sales_order_line_id: string
          start_date: string | null
          status: string
          updated_at: string
          updated_by: string | null
          warehouse_id: string
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          job_no: string
          job_qty: number
          notes?: string | null
          product_template_id?: string | null
          progress_pct?: number
          required_delivery_date?: string | null
          responsible_user_id?: string | null
          row_version?: number
          sales_order_id: string
          sales_order_line_id: string
          start_date?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          warehouse_id: string
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          job_no?: string
          job_qty?: number
          notes?: string | null
          product_template_id?: string | null
          progress_pct?: number
          required_delivery_date?: string | null
          responsible_user_id?: string | null
          row_version?: number
          sales_order_id?: string
          sales_order_line_id?: string
          start_date?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_product_template_id_fkey"
            columns: ["product_template_id"]
            isOneToOne: false
            referencedRelation: "product_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "jobs_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_sales_order_line_id_fkey"
            columns: ["sales_order_line_id"]
            isOneToOne: false
            referencedRelation: "sales_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          created_at: string
          created_by: string | null
          entry_date: string
          entry_no: string
          id: string
          narration: string | null
          source_id: string | null
          source_table: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          entry_date?: string
          entry_no: string
          id?: string
          narration?: string | null
          source_id?: string | null
          source_table?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          entry_date?: string
          entry_no?: string
          id?: string
          narration?: string | null
          source_id?: string | null
          source_table?: string | null
        }
        Relationships: []
      }
      journal_lines: {
        Row: {
          account_id: string
          bank_account_id: string | null
          credit: number
          debit: number
          id: string
          journal_entry_id: string
          memo: string | null
          party_id: string | null
          petty_cash_fund_id: string | null
        }
        Insert: {
          account_id: string
          bank_account_id?: string | null
          credit?: number
          debit?: number
          id?: string
          journal_entry_id: string
          memo?: string | null
          party_id?: string | null
          petty_cash_fund_id?: string | null
        }
        Update: {
          account_id?: string
          bank_account_id?: string | null
          credit?: number
          debit?: number
          id?: string
          journal_entry_id?: string
          memo?: string | null
          party_id?: string | null
          petty_cash_fund_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "journal_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "trial_balance"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "journal_lines_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "journal_lines_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_lines_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_lines_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_lines_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "journal_lines_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
        ]
      }
      login_sessions: {
        Row: {
          device_info: string | null
          id: string
          ip_address: string | null
          login_at: string
          login_method: string
          logout_at: string | null
          user_id: string
        }
        Insert: {
          device_info?: string | null
          id?: string
          ip_address?: string | null
          login_at?: string
          login_method?: string
          logout_at?: string | null
          user_id: string
        }
        Update: {
          device_info?: string | null
          id?: string
          ip_address?: string | null
          login_at?: string
          login_method?: string
          logout_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          description: string | null
          href: string | null
          id: string
          is_read: boolean
          recipient_user_id: string
          related_id: string | null
          related_table: string | null
          title: string
          type: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          href?: string | null
          id?: string
          is_read?: boolean
          recipient_user_id: string
          related_id?: string | null
          related_table?: string | null
          title: string
          type: string
        }
        Update: {
          created_at?: string
          description?: string | null
          href?: string | null
          id?: string
          is_read?: boolean
          recipient_user_id?: string
          related_id?: string | null
          related_table?: string | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      numbering_sequences: {
        Row: {
          current_value: number
          doc_type: string
          fy_reset: boolean
          id: string
          include_fy: boolean
          label: string
          last_reset_fy: number | null
          padding: number
          prefix: string
          updated_at: string
        }
        Insert: {
          current_value?: number
          doc_type: string
          fy_reset?: boolean
          id?: string
          include_fy?: boolean
          label: string
          last_reset_fy?: number | null
          padding?: number
          prefix: string
          updated_at?: string
        }
        Update: {
          current_value?: number
          doc_type?: string
          fy_reset?: boolean
          id?: string
          include_fy?: boolean
          label?: string
          last_reset_fy?: number | null
          padding?: number
          prefix?: string
          updated_at?: string
        }
        Relationships: []
      }
      parties: {
        Row: {
          billing_address: string | null
          cnic: string | null
          created_at: string
          created_by: string | null
          credit_days: number
          credit_limit: number
          id: string
          is_active: boolean
          legal_name: string
          ntn: string | null
          party_type: string
          province: string | null
          require_invoice_po: boolean
          require_quotation_attn: boolean
          row_version: number
          short_code: string | null
          strn: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          billing_address?: string | null
          cnic?: string | null
          created_at?: string
          created_by?: string | null
          credit_days?: number
          credit_limit?: number
          id?: string
          is_active?: boolean
          legal_name: string
          ntn?: string | null
          party_type: string
          province?: string | null
          require_invoice_po?: boolean
          require_quotation_attn?: boolean
          row_version?: number
          short_code?: string | null
          strn?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          billing_address?: string | null
          cnic?: string | null
          created_at?: string
          created_by?: string | null
          credit_days?: number
          credit_limit?: number
          id?: string
          is_active?: boolean
          legal_name?: string
          ntn?: string | null
          party_type?: string
          province?: string | null
          require_invoice_po?: boolean
          require_quotation_attn?: boolean
          row_version?: number
          short_code?: string | null
          strn?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parties_province_fkey"
            columns: ["province"]
            isOneToOne: false
            referencedRelation: "provinces"
            referencedColumns: ["code"]
          },
        ]
      }
      party_contacts: {
        Row: {
          designation: string | null
          email: string | null
          id: string
          is_primary: boolean
          name: string
          party_id: string
          phone: string | null
        }
        Insert: {
          designation?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean
          name: string
          party_id: string
          phone?: string | null
        }
        Update: {
          designation?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean
          name?: string
          party_id?: string
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "party_contacts_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_allocations: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string | null
          payment_id: string
          service_invoice_id: string | null
          supplier_bill_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          payment_id: string
          service_invoice_id?: string | null
          supplier_bill_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          payment_id?: string
          service_invoice_id?: string | null
          supplier_bill_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_allocations_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_outstanding"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "payment_allocations_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_allocations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_allocations_service_invoice_id_fkey"
            columns: ["service_invoice_id"]
            isOneToOne: false
            referencedRelation: "service_invoice_outstanding"
            referencedColumns: ["service_invoice_id"]
          },
          {
            foreignKeyName: "payment_allocations_service_invoice_id_fkey"
            columns: ["service_invoice_id"]
            isOneToOne: false
            referencedRelation: "service_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_allocations_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bill_outstanding"
            referencedColumns: ["supplier_bill_id"]
          },
          {
            foreignKeyName: "payment_allocations_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bills"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_amendments: {
        Row: {
          amended_at: string
          amended_by: string | null
          id: string
          new_values: Json
          old_values: Json
          payment_id: string
          reason: string | null
        }
        Insert: {
          amended_at?: string
          amended_by?: string | null
          id?: string
          new_values: Json
          old_values: Json
          payment_id: string
          reason?: string | null
        }
        Update: {
          amended_at?: string
          amended_by?: string | null
          id?: string
          new_values?: Json
          old_values?: Json
          payment_id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_amendments_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          bank_account_id: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          direction: string
          id: string
          method: string | null
          notes: string | null
          party_id: string
          payment_date: string
          payment_no: string
          petty_cash_fund_id: string | null
          reference_no: string | null
          row_version: number
          status: string
          unallocated_amount: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          amount: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          direction: string
          id?: string
          method?: string | null
          notes?: string | null
          party_id: string
          payment_date?: string
          payment_no: string
          petty_cash_fund_id?: string | null
          reference_no?: string | null
          row_version?: number
          status?: string
          unallocated_amount?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          amount?: number
          bank_account_id?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          direction?: string
          id?: string
          method?: string | null
          notes?: string | null
          party_id?: string
          payment_date?: string
          payment_no?: string
          petty_cash_fund_id?: string | null
          reference_no?: string | null
          row_version?: number
          status?: string
          unallocated_amount?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_account_balances"
            referencedColumns: ["bank_account_id"]
          },
          {
            foreignKeyName: "payments_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_fund_balances"
            referencedColumns: ["petty_cash_fund_id"]
          },
          {
            foreignKeyName: "payments_petty_cash_fund_id_fkey"
            columns: ["petty_cash_fund_id"]
            isOneToOne: false
            referencedRelation: "petty_cash_funds"
            referencedColumns: ["id"]
          },
        ]
      }
      petty_cash_funds: {
        Row: {
          created_at: string
          created_by: string | null
          custodian_user_id: string | null
          fund_name: string
          id: string
          is_active: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          custodian_user_id?: string | null
          fund_name: string
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          custodian_user_id?: string | null
          fund_name?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "petty_cash_funds_custodian_user_id_fkey"
            columns: ["custodian_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "petty_cash_funds_custodian_user_id_fkey"
            columns: ["custodian_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      product_template_lines: {
        Row: {
          id: string
          item_id: string
          qty_per_unit: number
          sort_order: number
          template_id: string
          unit: string | null
        }
        Insert: {
          id?: string
          item_id: string
          qty_per_unit: number
          sort_order?: number
          template_id: string
          unit?: string | null
        }
        Update: {
          id?: string
          item_id?: string
          qty_per_unit?: number
          sort_order?: number
          template_id?: string
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_template_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_template_lines_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "product_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_template_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      product_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          name: string
          output_item_id: string | null
          output_unit: string | null
          template_code: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          output_item_id?: string | null
          output_unit?: string | null
          template_code: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          output_item_id?: string | null
          output_unit?: string | null
          template_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_templates_output_item_id_fkey"
            columns: ["output_item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_templates_output_unit_fkey"
            columns: ["output_unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          is_active: boolean
          phone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id: string
          is_active?: boolean
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      provinces: {
        Row: {
          code: string
          name: string
        }
        Insert: {
          code: string
          name: string
        }
        Update: {
          code?: string
          name?: string
        }
        Relationships: []
      }
      purchase_order_lines: {
        Row: {
          amount: number | null
          description: string
          id: string
          item_id: string | null
          ordered_qty: number
          purchase_order_id: string
          rate: number
          received_qty: number
          sort_order: number
          tax_pct: number
          unit: string | null
        }
        Insert: {
          amount?: number | null
          description: string
          id?: string
          item_id?: string | null
          ordered_qty: number
          purchase_order_id: string
          rate: number
          received_qty?: number
          sort_order?: number
          tax_pct?: number
          unit?: string | null
        }
        Update: {
          amount?: number | null
          description?: string
          id?: string
          item_id?: string | null
          ordered_qty?: number
          purchase_order_id?: string
          rate?: number
          received_qty?: number
          sort_order?: number
          tax_pct?: number
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      purchase_order_revisions: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          purchase_order_id: string
          reason: string | null
          rev_no: number
          snapshot: Json
          summary: string
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          purchase_order_id: string
          reason?: string | null
          rev_no: number
          snapshot: Json
          summary: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          purchase_order_id?: string
          reason?: string | null
          rev_no?: number
          snapshot?: Json
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_revisions_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          expected_delivery: string | null
          grand_total: number
          id: string
          linked_sales_order_id: string | null
          po_no: string
          purchase_type: string
          responsible_user_id: string | null
          revision_no: number
          row_version: number
          status: string
          subtotal: number
          supplier_id: string
          tax_total: number
          updated_at: string
          updated_by: string | null
          warehouse_id: string | null
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          expected_delivery?: string | null
          grand_total?: number
          id?: string
          linked_sales_order_id?: string | null
          po_no: string
          purchase_type: string
          responsible_user_id?: string | null
          revision_no?: number
          row_version?: number
          status?: string
          subtotal?: number
          supplier_id: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          expected_delivery?: string | null
          grand_total?: number
          id?: string
          linked_sales_order_id?: string | null
          po_no?: string
          purchase_type?: string
          responsible_user_id?: string | null
          revision_no?: number
          row_version?: number
          status?: string
          subtotal?: number
          supplier_id?: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_linked_sales_order_id_fkey"
            columns: ["linked_sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_return_lines: {
        Row: {
          amount: number | null
          description: string
          id: string
          item_id: string | null
          qty: number
          rate: number
          return_id: string
          sort_order: number
          supplier_bill_line_id: string
          tax_pct: number
        }
        Insert: {
          amount?: number | null
          description: string
          id?: string
          item_id?: string | null
          qty: number
          rate?: number
          return_id: string
          sort_order?: number
          supplier_bill_line_id: string
          tax_pct?: number
        }
        Update: {
          amount?: number | null
          description?: string
          id?: string
          item_id?: string | null
          qty?: number
          rate?: number
          return_id?: string
          sort_order?: number
          supplier_bill_line_id?: string
          tax_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_return_lines_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "purchase_returns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_return_lines_supplier_bill_line_id_fkey"
            columns: ["supplier_bill_line_id"]
            isOneToOne: false
            referencedRelation: "supplier_bill_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_returns: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          grand_total: number
          id: string
          reason: string
          return_date: string
          return_no: string
          status: string
          subtotal: number
          supplier_bill_id: string
          supplier_id: string
          tax_total: number
          updated_at: string
          updated_by: string | null
          warehouse_id: string
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          reason: string
          return_date?: string
          return_no: string
          status?: string
          subtotal?: number
          supplier_bill_id: string
          supplier_id: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id: string
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          reason?: string
          return_date?: string
          return_no?: string
          status?: string
          subtotal?: number
          supplier_bill_id?: string
          supplier_id?: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_returns_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bill_outstanding"
            referencedColumns: ["supplier_bill_id"]
          },
          {
            foreignKeyName: "purchase_returns_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_returns_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_returns_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      queries: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          next_followup_at: string | null
          notes: string | null
          party_id: string
          query_date: string
          query_no: string
          requirement: string
          responsible_user_id: string | null
          row_version: number
          source: string | null
          status: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          next_followup_at?: string | null
          notes?: string | null
          party_id: string
          query_date?: string
          query_no: string
          requirement: string
          responsible_user_id?: string | null
          row_version?: number
          source?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          next_followup_at?: string | null
          notes?: string | null
          party_id?: string
          query_date?: string
          query_no?: string
          requirement?: string
          responsible_user_id?: string | null
          row_version?: number
          source?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "queries_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "queries_source_fkey"
            columns: ["source"]
            isOneToOne: false
            referencedRelation: "query_sources"
            referencedColumns: ["code"]
          },
        ]
      }
      query_assignments: {
        Row: {
          accepted_at: string | null
          assigned_by: string
          assigned_to: string
          completed_at: string | null
          created_at: string
          id: string
          query_id: string
          status: string
        }
        Insert: {
          accepted_at?: string | null
          assigned_by: string
          assigned_to: string
          completed_at?: string | null
          created_at?: string
          id?: string
          query_id: string
          status?: string
        }
        Update: {
          accepted_at?: string | null
          assigned_by?: string
          assigned_to?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          query_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "query_assignments_query_id_fkey"
            columns: ["query_id"]
            isOneToOne: false
            referencedRelation: "queries"
            referencedColumns: ["id"]
          },
        ]
      }
      query_sources: {
        Row: {
          code: string
          name: string
        }
        Insert: {
          code: string
          name: string
        }
        Update: {
          code?: string
          name?: string
        }
        Relationships: []
      }
      quotation_lines: {
        Row: {
          amount: number | null
          description: string
          id: string
          item_id: string | null
          qty: number
          rate: number
          revision_id: string
          sort_order: number
          tax_pct: number
          unit: string | null
          line_type: string | null
          source_line_id: string | null
        }
        Insert: {
          amount?: number | null
          description: string
          id?: string
          item_id?: string | null
          qty: number
          rate: number
          revision_id: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
          line_type?: string | null
          source_line_id?: string | null
        }
        Update: {
          amount?: number | null
          description?: string
          id?: string
          item_id?: string | null
          qty?: number
          rate?: number
          revision_id?: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
          line_type?: string | null
          source_line_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotation_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotation_lines_revision_id_fkey"
            columns: ["revision_id"]
            isOneToOne: false
            referencedRelation: "quotation_revisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotation_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      quotation_revisions: {
        Row: {
          created_at: string
          created_by: string | null
          delivery_terms: string | null
          grand_total: number
          id: string
          is_current: boolean
          payment_terms: string | null
          quotation_id: string
          reason: string | null
          rev_no: number
          subtotal: number
          tax_total: number
          terms: string | null
          validity_date: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          delivery_terms?: string | null
          grand_total?: number
          id?: string
          is_current?: boolean
          payment_terms?: string | null
          quotation_id: string
          reason?: string | null
          rev_no: number
          subtotal?: number
          tax_total?: number
          terms?: string | null
          validity_date?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delivery_terms?: string | null
          grand_total?: number
          id?: string
          is_current?: boolean
          payment_terms?: string | null
          quotation_id?: string
          reason?: string | null
          rev_no?: number
          subtotal?: number
          tax_total?: number
          terms?: string | null
          validity_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotation_revisions_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "po_linkable_quotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotation_revisions_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      quotations: {
        Row: {
          attn: string | null
          created_at: string
          created_by: string | null
          id: string
          party_id: string
          query_id: string
          quotation_no: string
          responsible_user_id: string | null
          status: string
          subject: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          attn?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          party_id: string
          query_id: string
          quotation_no: string
          responsible_user_id?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          attn?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          party_id?: string
          query_id?: string
          quotation_no?: string
          responsible_user_id?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotations_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_query_id_fkey"
            columns: ["query_id"]
            isOneToOne: false
            referencedRelation: "queries"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          permission_key: string
          role_codes: string[]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          permission_key: string
          role_codes?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          permission_key?: string
          role_codes?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      roles: {
        Row: {
          code: string
          description: string | null
          id: string
          name: string
        }
        Insert: {
          code: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          code?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      order_cost_entries: {
        Row: {
          amount: number
          cost_date: string
          created_at: string
          created_by: string | null
          id: string
          label: string
          sales_order_id: string | null
          service_job_id: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          amount: number
          cost_date?: string
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          sales_order_id?: string | null
          service_job_id?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          amount?: number
          cost_date?: string
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          sales_order_id?: string | null
          service_job_id?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      sales_order_costs: {
        Row: {
          estimated_cost: number
          sales_order_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          estimated_cost: number
          sales_order_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          estimated_cost?: number
          sales_order_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_costs_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: true
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_order_lines: {
        Row: {
          amount: number | null
          delivered_qty: number
          description: string
          id: string
          invoiced_qty: number
          item_id: string | null
          ordered_qty: number
          rate: number
          sales_order_id: string
          sort_order: number
          tax_pct: number
          unit: string | null
          quotation_line_id: string | null
        }
        Insert: {
          amount?: number | null
          delivered_qty?: number
          description: string
          id?: string
          invoiced_qty?: number
          item_id?: string | null
          ordered_qty: number
          rate: number
          sales_order_id: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
          quotation_line_id?: string | null
        }
        Update: {
          amount?: number | null
          delivered_qty?: number
          description?: string
          id?: string
          invoiced_qty?: number
          item_id?: string | null
          ordered_qty?: number
          rate?: number
          sales_order_id?: string
          sort_order?: number
          tax_pct?: number
          unit?: string | null
          quotation_line_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_order_lines_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_order_lines_unit_fkey"
            columns: ["unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      sales_order_revisions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          reason: string
          rev_no: number
          sales_order_id: string
          snapshot: Json
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          reason: string
          rev_no: number
          sales_order_id: string
          snapshot: Json
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          reason?: string
          rev_no?: number
          sales_order_id?: string
          snapshot?: Json
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_revisions_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_orders: {
        Row: {
          business_line: string
          cancel_reason: string | null
          client_po_number: string
          created_at: string
          created_by: string | null
          delivery_schedule: string | null
          grand_total: number
          id: string
          party_id: string
          payment_terms: string | null
          po_date: string
          query_id: string
          quotation_id: string
          responsible_user_id: string | null
          row_version: number
          so_no: string
          status: string
          subtotal: number
          tax_total: number
          updated_at: string
          updated_by: string | null
          work_heading: string | null
        }
        Insert: {
          business_line: string
          cancel_reason?: string | null
          client_po_number: string
          created_at?: string
          created_by?: string | null
          delivery_schedule?: string | null
          grand_total?: number
          id?: string
          party_id: string
          payment_terms?: string | null
          po_date?: string
          query_id: string
          quotation_id: string
          responsible_user_id?: string | null
          row_version?: number
          so_no: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          work_heading?: string | null
        }
        Update: {
          business_line?: string
          cancel_reason?: string | null
          client_po_number?: string
          created_at?: string
          created_by?: string | null
          delivery_schedule?: string | null
          grand_total?: number
          id?: string
          party_id?: string
          payment_terms?: string | null
          po_date?: string
          query_id?: string
          quotation_id?: string
          responsible_user_id?: string | null
          row_version?: number
          so_no?: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          work_heading?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_orders_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_orders_query_id_fkey"
            columns: ["query_id"]
            isOneToOne: false
            referencedRelation: "queries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_orders_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "po_linkable_quotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_orders_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_return_lines: {
        Row: {
          amount: number | null
          description: string
          id: string
          invoice_line_id: string
          item_id: string | null
          qty: number
          rate: number
          return_id: string
          sort_order: number
          stock_value: number
          tax_pct: number
          unit: string | null
        }
        Insert: {
          amount?: number | null
          description: string
          id?: string
          invoice_line_id: string
          item_id?: string | null
          qty: number
          rate?: number
          return_id: string
          sort_order?: number
          stock_value?: number
          tax_pct?: number
          unit?: string | null
        }
        Update: {
          amount?: number | null
          description?: string
          id?: string
          invoice_line_id?: string
          item_id?: string | null
          qty?: number
          rate?: number
          return_id?: string
          sort_order?: number
          stock_value?: number
          tax_pct?: number
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_return_lines_invoice_line_id_fkey"
            columns: ["invoice_line_id"]
            isOneToOne: false
            referencedRelation: "invoice_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_return_lines_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "sales_returns"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_returns: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          grand_total: number
          id: string
          invoice_id: string
          party_id: string
          reason: string
          return_date: string
          return_no: string
          sales_order_id: string
          status: string
          subtotal: number
          tax_total: number
          updated_at: string
          updated_by: string | null
          warehouse_id: string
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          invoice_id: string
          party_id: string
          reason: string
          return_date?: string
          return_no: string
          sales_order_id: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id: string
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          invoice_id?: string
          party_id?: string
          reason?: string
          return_date?: string
          return_no?: string
          sales_order_id?: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_returns_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_outstanding"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "sales_returns_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_returns_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_returns_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_returns_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      service_job_cost_ledger: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          doc_id: string | null
          id: string
          item_id: string | null
          job_id: string | null
          label: string | null
          line_id: string | null
          memo: string | null
          qty: number | null
          service_job_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          doc_id?: string | null
          id?: string
          item_id?: string | null
          job_id?: string | null
          label?: string | null
          line_id?: string | null
          memo?: string | null
          qty?: number | null
          service_job_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          doc_id?: string | null
          id?: string
          item_id?: string | null
          job_id?: string | null
          label?: string | null
          line_id?: string | null
          memo?: string | null
          qty?: number | null
          service_job_id?: string | null
        }
        Relationships: [
          { foreignKeyName: "service_job_cost_ledger_doc_id_fkey", columns: ["doc_id"], isOneToOne: false, referencedRelation: "service_material_docs", referencedColumns: ["id"] },
          { foreignKeyName: "service_job_cost_ledger_item_id_fkey", columns: ["item_id"], isOneToOne: false, referencedRelation: "items", referencedColumns: ["id"] },
          { foreignKeyName: "service_job_cost_ledger_job_id_fkey", columns: ["job_id"], isOneToOne: false, referencedRelation: "jobs", referencedColumns: ["id"] },
          { foreignKeyName: "service_job_cost_ledger_line_id_fkey", columns: ["line_id"], isOneToOne: false, referencedRelation: "service_material_lines", referencedColumns: ["id"] },
          { foreignKeyName: "service_job_cost_ledger_service_job_id_fkey", columns: ["service_job_id"], isOneToOne: false, referencedRelation: "service_jobs", referencedColumns: ["id"] },
        ]
      }
      service_material_docs: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          dc_description: string | null
          doc_date: string
          doc_no: string
          driver_name: string | null
          id: string
          journal_entry_id: string | null
          job_id: string | null
          kind: string
          party_id: string
          reference: string | null
          remarks: string | null
          service_job_id: string | null
          status: string
          updated_at: string
          updated_by: string | null
          vehicle_no: string | null
          warehouse_id: string | null
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          dc_description?: string | null
          doc_date?: string
          doc_no: string
          driver_name?: string | null
          id?: string
          journal_entry_id?: string | null
          kind: string
          party_id: string
          remarks?: string | null
          service_job_id: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
          warehouse_id?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          dc_description?: string | null
          doc_date?: string
          doc_no?: string
          driver_name?: string | null
          id?: string
          journal_entry_id?: string | null
          job_id?: string | null
          kind?: string
          party_id?: string
          reference?: string | null
          remarks?: string | null
          service_job_id?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
          warehouse_id?: string | null
        }
        Relationships: [
          { foreignKeyName: "service_material_docs_job_id_fkey", columns: ["job_id"], isOneToOne: false, referencedRelation: "jobs", referencedColumns: ["id"] },
          { foreignKeyName: "service_material_docs_journal_entry_id_fkey", columns: ["journal_entry_id"], isOneToOne: false, referencedRelation: "journal_entries", referencedColumns: ["id"] },
          { foreignKeyName: "service_material_docs_party_id_fkey", columns: ["party_id"], isOneToOne: false, referencedRelation: "parties", referencedColumns: ["id"] },
          { foreignKeyName: "service_material_docs_service_job_id_fkey", columns: ["service_job_id"], isOneToOne: false, referencedRelation: "service_jobs", referencedColumns: ["id"] },
          { foreignKeyName: "service_material_docs_warehouse_id_fkey", columns: ["warehouse_id"], isOneToOne: false, referencedRelation: "warehouses", referencedColumns: ["id"] },
        ]
      }
      service_material_lines: {
        Row: {
          description: string
          doc_id: string
          id: string
          is_stock: boolean
          item_id: string | null
          line_description: string | null
          qty: number
          sort_order: number
          unit: string | null
        }
        Insert: {
          description: string
          doc_id: string
          id?: string
          is_stock?: boolean
          item_id?: string | null
          line_description?: string | null
          qty: number
          sort_order?: number
          unit?: string | null
        }
        Update: {
          description?: string
          doc_id?: string
          id?: string
          is_stock?: boolean
          item_id?: string | null
          line_description?: string | null
          qty?: number
          sort_order?: number
          unit?: string | null
        }
        Relationships: [
          { foreignKeyName: "service_material_lines_doc_id_fkey", columns: ["doc_id"], isOneToOne: false, referencedRelation: "service_material_docs", referencedColumns: ["id"] },
          { foreignKeyName: "service_material_lines_item_id_fkey", columns: ["item_id"], isOneToOne: false, referencedRelation: "items", referencedColumns: ["id"] },
        ]
      }
      service_deliveries: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          delivery_date: string
          delivery_no: string
          driver_name: string | null
          id: string
          party_id: string
          remarks: string | null
          row_version: number
          service_job_id: string
          status: string
          updated_at: string
          updated_by: string | null
          vehicle_no: string | null
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          delivery_date?: string
          delivery_no: string
          driver_name?: string | null
          id?: string
          party_id: string
          remarks?: string | null
          row_version?: number
          service_job_id: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          delivery_date?: string
          delivery_no?: string
          driver_name?: string | null
          id?: string
          party_id?: string
          remarks?: string | null
          row_version?: number
          service_job_id?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_deliveries_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_deliveries_service_job_id_fkey"
            columns: ["service_job_id"]
            isOneToOne: false
            referencedRelation: "service_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      service_invoice_lines: {
        Row: {
          amount: number | null
          description: string
          id: string
          qty: number
          rate: number
          service_invoice_id: string
          sort_order: number
          tax_pct: number
        }
        Insert: {
          amount?: number | null
          description: string
          id?: string
          qty?: number
          rate?: number
          service_invoice_id: string
          sort_order?: number
          tax_pct?: number
        }
        Update: {
          amount?: number | null
          description?: string
          id?: string
          qty?: number
          rate?: number
          service_invoice_id?: string
          sort_order?: number
          tax_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_invoice_lines_service_invoice_id_fkey"
            columns: ["service_invoice_id"]
            isOneToOne: false
            referencedRelation: "service_invoice_outstanding"
            referencedColumns: ["service_invoice_id"]
          },
          {
            foreignKeyName: "service_invoice_lines_service_invoice_id_fkey"
            columns: ["service_invoice_id"]
            isOneToOne: false
            referencedRelation: "service_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      service_invoices: {
        Row: {
          cancel_reason: string | null
          client_po_no: string | null
          created_at: string
          created_by: string | null
          grand_total: number
          id: string
          invoice_date: string
          invoice_no: string
          party_id: string
          row_version: number
          service_job_id: string
          status: string
          subtotal: number
          tax_total: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cancel_reason?: string | null
          client_po_no?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          invoice_date?: string
          invoice_no: string
          party_id: string
          row_version?: number
          service_job_id: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cancel_reason?: string | null
          client_po_no?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          id?: string
          invoice_date?: string
          invoice_no?: string
          party_id?: string
          row_version?: number
          service_job_id?: string
          status?: string
          subtotal?: number
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_invoices_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_invoices_service_job_id_fkey"
            columns: ["service_job_id"]
            isOneToOne: false
            referencedRelation: "service_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      service_jobs: {
        Row: {
          asset_description: string
          cancel_reason: string | null
          client_po_no: string | null
          created_at: string
          created_by: string | null
          customer_dc_date: string | null
          customer_dc_no: string | null
          id: string
          job_no: string
          party_id: string
          received_condition_notes: string | null
          responsible_user_id: string | null
          row_version: number
          status: string
          updated_at: string
          updated_by: string | null
          quoted_lines: Json
          quotation_id: string | null
          work_heading: string | null
        }
        Insert: {
          asset_description: string
          cancel_reason?: string | null
          client_po_no?: string | null
          created_at?: string
          created_by?: string | null
          customer_dc_date?: string | null
          customer_dc_no?: string | null
          id?: string
          job_no: string
          party_id: string
          received_condition_notes?: string | null
          responsible_user_id?: string | null
          row_version?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
          quoted_lines?: Json
          quotation_id?: string | null
          work_heading?: string | null
        }
        Update: {
          asset_description?: string
          cancel_reason?: string | null
          client_po_no?: string | null
          created_at?: string
          created_by?: string | null
          customer_dc_date?: string | null
          customer_dc_no?: string | null
          id?: string
          job_no?: string
          party_id?: string
          received_condition_notes?: string | null
          responsible_user_id?: string | null
          row_version?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
          quoted_lines?: Json
          quotation_id?: string | null
          work_heading?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_jobs_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_adjustments: {
        Row: {
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          item_id: string
          qty_delta: number
          reason: string
          requested_at: string
          requested_by: string | null
          status: string
          warehouse_id: string
        }
        Insert: {
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          item_id: string
          qty_delta: number
          reason: string
          requested_at?: string
          requested_by?: string | null
          status?: string
          warehouse_id: string
        }
        Update: {
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          item_id?: string
          qty_delta?: number
          reason?: string
          requested_at?: string
          requested_by?: string | null
          status?: string
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_adjustments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_adjustments_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_ledger: {
        Row: {
          avg_cost: number
          created_at: string
          created_by: string | null
          id: string
          item_id: string
          notes: string | null
          qty: number
          rate: number
          ref_id: string | null
          ref_table: string | null
          running_balance: number
          seq: number
          txn_type: string
          warehouse_id: string
        }
        Insert: {
          avg_cost?: number
          created_at?: string
          created_by?: string | null
          id?: string
          item_id: string
          notes?: string | null
          qty: number
          rate?: number
          ref_id?: string | null
          ref_table?: string | null
          running_balance: number
          seq?: number
          txn_type: string
          warehouse_id: string
        }
        Update: {
          avg_cost?: number
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string
          notes?: string | null
          qty?: number
          rate?: number
          ref_id?: string | null
          ref_table?: string | null
          running_balance?: number
          seq?: number
          txn_type?: string
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_ledger_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_ledger_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_reservations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          item_id: string
          job_id: string
          reservation_mode: string
          reserved_qty: number
          status: string
          warehouse_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          item_id: string
          job_id: string
          reservation_mode: string
          reserved_qty: number
          status?: string
          warehouse_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string
          job_id?: string
          reservation_mode?: string
          reserved_qty?: number
          status?: string
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_reservations_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_reservations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_reservations_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfer_lines: {
        Row: {
          id: string
          item_id: string
          qty: number
          rate: number
          sort_order: number
          transfer_id: string
        }
        Insert: {
          id?: string
          item_id: string
          qty: number
          rate?: number
          sort_order?: number
          transfer_id: string
        }
        Update: {
          id?: string
          item_id?: string
          qty?: number
          rate?: number
          sort_order?: number
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfer_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfer_lines_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "stock_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfers: {
        Row: {
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          from_warehouse_id: string
          id: string
          remarks: string | null
          status: string
          to_warehouse_id: string
          transfer_date: string
          transfer_no: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          from_warehouse_id: string
          id?: string
          remarks?: string | null
          status?: string
          to_warehouse_id: string
          transfer_date?: string
          transfer_no: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          from_warehouse_id?: string
          id?: string
          remarks?: string | null
          status?: string
          to_warehouse_id?: string
          transfer_date?: string
          transfer_no?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfers_from_warehouse_id_fkey"
            columns: ["from_warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_to_warehouse_id_fkey"
            columns: ["to_warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_bill_lines: {
        Row: {
          amount: number | null
          description: string
          grn_line_id: string | null
          id: string
          item_id: string | null
          qty: number
          rate: number
          returned_qty: number
          sort_order: number
          supplier_bill_id: string
          tax_pct: number
        }
        Insert: {
          amount?: number | null
          description: string
          grn_line_id?: string | null
          id?: string
          item_id?: string | null
          qty: number
          rate?: number
          returned_qty?: number
          sort_order?: number
          supplier_bill_id: string
          tax_pct?: number
        }
        Update: {
          amount?: number | null
          description?: string
          grn_line_id?: string | null
          id?: string
          item_id?: string | null
          qty?: number
          rate?: number
          returned_qty?: number
          sort_order?: number
          supplier_bill_id?: string
          tax_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "supplier_bill_lines_grn_line_id_fkey"
            columns: ["grn_line_id"]
            isOneToOne: false
            referencedRelation: "grn_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_bill_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_bill_lines_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bill_outstanding"
            referencedColumns: ["supplier_bill_id"]
          },
          {
            foreignKeyName: "supplier_bill_lines_supplier_bill_id_fkey"
            columns: ["supplier_bill_id"]
            isOneToOne: false
            referencedRelation: "supplier_bills"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_bills: {
        Row: {
          bill_date: string
          bill_no: string
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          grand_total: number
          grn_id: string | null
          id: string
          purchase_order_id: string | null
          row_version: number
          status: string
          subtotal: number
          supplier_bill_ref: string | null
          supplier_id: string
          tax_total: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          bill_date?: string
          bill_no: string
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          grn_id?: string | null
          id?: string
          purchase_order_id?: string | null
          row_version?: number
          status?: string
          subtotal?: number
          supplier_bill_ref?: string | null
          supplier_id: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bill_date?: string
          bill_no?: string
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          grand_total?: number
          grn_id?: string | null
          id?: string
          purchase_order_id?: string | null
          row_version?: number
          status?: string
          subtotal?: number
          supplier_bill_ref?: string | null
          supplier_id?: string
          tax_total?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_bills_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "grns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_bills_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_bills_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      system_bootstrap: {
        Row: {
          id: boolean
          owner_bootstrapped_at: string | null
        }
        Insert: {
          id?: boolean
          owner_bootstrapped_at?: string | null
        }
        Update: {
          id?: boolean
          owner_bootstrapped_at?: string | null
        }
        Relationships: []
      }
      recurring_tasks: {
        Row: {
          assigned_to: string
          created_at: string
          created_by: string | null
          description: string | null
          due_time: string | null
          end_date: string | null
          frequency: string
          id: string
          is_active: boolean
          last_generated_date: string | null
          month: number | null
          month_day: number | null
          priority: string
          start_date: string
          title: string
          updated_at: string
          weekdays: number[]
        }
        Insert: {
          assigned_to: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_time?: string | null
          end_date?: string | null
          frequency: string
          id?: string
          is_active?: boolean
          last_generated_date?: string | null
          month?: number | null
          month_day?: number | null
          priority?: string
          start_date?: string
          title: string
          updated_at?: string
          weekdays?: number[]
        }
        Update: {
          assigned_to?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_time?: string | null
          end_date?: string | null
          frequency?: string
          id?: string
          is_active?: boolean
          last_generated_date?: string | null
          month?: number | null
          month_day?: number | null
          priority?: string
          start_date?: string
          title?: string
          updated_at?: string
          weekdays?: number[]
        }
        Relationships: [
          { foreignKeyName: "recurring_tasks_assigned_to_fkey", columns: ["assigned_to"], isOneToOne: false, referencedRelation: "profiles", referencedColumns: ["id"] },
          { foreignKeyName: "recurring_tasks_created_by_fkey", columns: ["created_by"], isOneToOne: false, referencedRelation: "profiles", referencedColumns: ["id"] },
        ]
      }
      tasks: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          assigned_to: string
          cancel_reason: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string
          related_id: string | null
          related_table: string | null
          status: string
          title: string
          updated_at: string
          updated_by: string | null
          due_time: string | null
          recurring_task_id: string | null
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          assigned_to: string
          cancel_reason?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string
          related_id?: string | null
          related_table?: string | null
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
          due_time?: string | null
          recurring_task_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          assigned_to?: string
          cancel_reason?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string
          related_id?: string | null
          related_table?: string | null
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
          due_time?: string | null
          recurring_task_id?: string | null
        }
        Relationships: [
          { foreignKeyName: "tasks_recurring_task_id_fkey", columns: ["recurring_task_id"], isOneToOne: false, referencedRelation: "recurring_tasks", referencedColumns: ["id"] },
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      trusted_senders: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
        }
        Relationships: []
      }
      unit_conversions: {
        Row: {
          factor: number
          from_unit: string
          to_unit: string
        }
        Insert: {
          factor: number
          from_unit: string
          to_unit: string
        }
        Update: {
          factor?: number
          from_unit?: string
          to_unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "unit_conversions_from_unit_fkey"
            columns: ["from_unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "unit_conversions_to_unit_fkey"
            columns: ["to_unit"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["code"]
          },
        ]
      }
      units: {
        Row: {
          code: string
          name: string
        }
        Insert: {
          code: string
          name: string
        }
        Update: {
          code?: string
          name?: string
        }
        Relationships: []
      }
      user_invites: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          invited_by: string
          revoked_at: string | null
          role_ids: string[]
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          invited_by: string
          revoked_at?: string | null
          role_ids?: string[]
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          invited_by?: string
          revoked_at?: string | null
          role_ids?: string[]
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          role_id: string
          user_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          role_id: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          assigned_user_id: string | null
          assignment_date: string | null
          created_at: string
          created_by: string | null
          current_meter_reading: number
          id: string
          make_model: string | null
          opening_meter_reading: number
          registration_no: string | null
          status: string
          updated_at: string
          updated_by: string | null
          vehicle_no: string
          vehicle_type: string | null
        }
        Insert: {
          assigned_user_id?: string | null
          assignment_date?: string | null
          created_at?: string
          created_by?: string | null
          current_meter_reading?: number
          id?: string
          make_model?: string | null
          opening_meter_reading?: number
          registration_no?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no: string
          vehicle_type?: string | null
        }
        Update: {
          assigned_user_id?: string | null
          assignment_date?: string | null
          created_at?: string
          created_by?: string | null
          current_meter_reading?: number
          id?: string
          make_model?: string | null
          opening_meter_reading?: number
          registration_no?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          vehicle_no?: string
          vehicle_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      warehouses: {
        Row: {
          address: string | null
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      bank_account_balances: {
        Row: {
          account_name: string | null
          account_number: string | null
          balance: number | null
          bank_account_id: string | null
          bank_name: string | null
          is_active: boolean | null
        }
        Relationships: []
      }
      cash_in_hand_balance: {
        Row: {
          balance: number | null
        }
        Relationships: []
      }
      current_stock: {
        Row: {
          as_of: string | null
          avg_cost: number | null
          item_id: string | null
          qty_on_hand: number | null
          stock_value: number | null
          warehouse_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_ledger_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_ledger_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_advance_balances: {
        Row: {
          advance_date: string | null
          advance_no: string | null
          amount: number | null
          employee_id: string | null
          id: string | null
          installment: number | null
          outstanding: number | null
          recovered: number | null
          status: string | null
        }
        Insert: {
          advance_date?: string | null
          advance_no?: string | null
          amount?: number | null
          employee_id?: string | null
          id?: string | null
          installment?: number | null
          outstanding?: never
          recovered?: never
          status?: string | null
        }
        Update: {
          advance_date?: string | null
          advance_no?: string | null
          amount?: number | null
          employee_id?: string | null
          id?: string | null
          installment?: number | null
          outstanding?: never
          recovered?: never
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_advances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_advances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees_current"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_employees_current: {
        Row: {
          address: string | null
          cnic: string | null
          code: string | null
          created_at: string | null
          created_by: string | null
          department: string | null
          designation: string | null
          employee_type: string | null
          father_name: string | null
          full_name: string | null
          has_overrides: boolean | null
          id: string | null
          join_date: string | null
          leave_date: string | null
          monthly_salary: number | null
          next_change_from: string | null
          notes: string | null
          phone: string | null
          policy_group_id: string | null
          policy_group_name: string | null
          status: string | null
          terms_from: string | null
          terms_id: string | null
          updated_at: string | null
          wage_basis: string | null
          wage_rate: number | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_employee_terms_policy_group_id_fkey"
            columns: ["policy_group_id"]
            isOneToOne: false
            referencedRelation: "hr_policy_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employees_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_employees_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      invoice_outstanding: {
        Row: {
          allocated_amount: number | null
          grand_total: number | null
          invoice_id: string | null
          outstanding_amount: number | null
          party_id: string | null
          returned_amount: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      party_ap_summary: {
        Row: {
          supplier_id: string | null
          total_outstanding: number | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_bills_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      party_ar_summary: {
        Row: {
          party_id: string | null
          total_outstanding: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      petty_cash_fund_balances: {
        Row: {
          balance: number | null
          custodian_user_id: string | null
          fund_name: string | null
          is_active: boolean | null
          petty_cash_fund_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "petty_cash_funds_custodian_user_id_fkey"
            columns: ["custodian_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "petty_cash_funds_custodian_user_id_fkey"
            columns: ["custodian_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
      po_linkable_quotations: {
        Row: {
          id: string | null
          party_name: string | null
          query_no: string | null
          quotation_no: string | null
          status: string | null
        }
        Relationships: []
      }
      reserved_stock: {
        Row: {
          item_id: string | null
          reserved_qty: number | null
          warehouse_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_reservations_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_reservations_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      responsible_person_expense_summary: {
        Row: {
          expense_count: number | null
          full_name: string | null
          pending_settlement_count: number | null
          total_expense: number | null
          user_id: string | null
        }
        Relationships: []
      }
      service_invoice_outstanding: {
        Row: {
          allocated_amount: number | null
          grand_total: number | null
          outstanding_amount: number | null
          party_id: string | null
          service_invoice_id: string | null
        }
        Insert: {
          allocated_amount?: never
          grand_total?: number | null
          outstanding_amount?: never
          party_id?: string | null
          service_invoice_id?: string | null
        }
        Update: {
          allocated_amount?: never
          grand_total?: number | null
          outstanding_amount?: never
          party_id?: string | null
          service_invoice_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_invoices_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_availability: {
        Row: {
          avg_cost: number | null
          free_qty: number | null
          item_id: string | null
          qty_on_hand: number | null
          reserved_qty: number | null
          warehouse_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_ledger_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_ledger_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_bill_outstanding: {
        Row: {
          allocated_amount: number | null
          grand_total: number | null
          outstanding_amount: number | null
          returned_amount: number | null
          supplier_bill_id: string | null
          supplier_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_bills_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      trial_balance: {
        Row: {
          account_id: string | null
          account_type: string | null
          balance: number | null
          code: string | null
          name: string | null
          total_credit: number | null
          total_debit: number | null
        }
        Relationships: []
      }
      vehicle_expense_summary: {
        Row: {
          assigned_user_id: string | null
          current_meter_reading: number | null
          fuel_expense: number | null
          maintenance_expense: number | null
          make_model: string | null
          opening_meter_reading: number | null
          status: string | null
          total_expense: number | null
          vehicle_id: string | null
          vehicle_no: string | null
          vehicle_type: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "responsible_person_expense_summary"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Functions: {
      _fn_cron_generate_daily_snapshot: { Args: never; Returns: undefined }
      _fn_generate_daily_snapshot_core: {
        Args: { p_date: string }
        Returns: string
      }
      _fn_hr_advance_due: { Args: { p_employee_id: string }; Returns: number }
      _fn_hr_advance_outstanding: {
        Args: { p_employee_id: string }
        Returns: number
      }
      _fn_hr_assert_group_open: {
        Args: { p_from: string; p_group_id: string }
        Returns: undefined
      }
      _fn_hr_assert_terms_open: {
        Args: { p_employee_id: string; p_from: string }
        Returns: undefined
      }
      _fn_hr_clean_terms: {
        Args: {
          p_effective_from: string
          p_employee_type: string
          p_monthly_salary: number
          p_policy_group_id: string
          p_rule_overrides: Json
          p_wage_basis: string
          p_wage_rate: number
        }
        Returns: Record<string, unknown>
      }
      _fn_hr_compute_line: {
        Args: {
          p_cycle: string
          p_employee_id: string
          p_from: string
          p_kind: string
          p_sheet_id: string
          p_to: string
        }
        Returns: Json
      }
      _fn_hr_compute_sheet: { Args: { p_sheet_id: string }; Returns: undefined }
      _fn_hr_day_kind: {
        Args: { p_date: string; p_rules: Json }
        Returns: string
      }
      _fn_hr_day_locked: {
        Args: { p_date: string; p_employee_id: string }
        Returns: boolean
      }
      _fn_hr_day_on_sheet: {
        Args: {
          p_cycle: string
          p_employee_type: string
          p_kind: string
          p_rules: Json
        }
        Returns: boolean
      }
      _fn_hr_entry_pairs: {
        Args: { a: Database["public"]["Tables"]["hr_attendance"]["Row"] }
        Returns: Json
      }
      _fn_hr_month_working_days: {
        Args: { p_day: string; p_employee_id: string }
        Returns: number
      }
      _fn_hr_paid_shift: { Args: { p_rules: Json }; Returns: number }
      _fn_hr_reverse_entry: {
        Args: {
          p_entry_id: string
          p_narration: string
          p_source_id: string
          p_source_table: string
        }
        Returns: string
      }
      _fn_hr_rules_on: {
        Args: { p_date: string; p_employee_id: string }
        Returns: Json
      }
      _fn_insert_quotation_lines: {
        Args: { p_lines: Json; p_revision_id: string }
        Returns: {
          grand_total: number
          subtotal: number
          tax_total: number
        }[]
      }
      _fn_next_account_code: {
        Args: { p_parent_code: string }
        Returns: string
      }
      _fn_post_journal_entry_core:
        | {
            Args: {
              p_entry_date: string
              p_lines: Json
              p_narration: string
              p_source_id: string
              p_source_table: string
            }
            Returns: string
          }
        | {
            Args: {
              p_entry_date: string
              p_entry_id: string
              p_lines: Json
              p_narration: string
              p_source_id: string
              p_source_table: string
            }
            Returns: string
          }
      _fn_post_stock_ledger: {
        Args: {
          p_item_id: string
          p_notes: string
          p_qty: number
          p_rate: number
          p_ref_id: string
          p_ref_table: string
          p_txn_type: string
          p_warehouse_id: string
        }
        Returns: string
      }
      _fn_recalc_job_material_status: {
        Args: { p_job_id: string }
        Returns: undefined
      }
      _fn_recalc_po_totals: {
        Args: { p_purchase_order_id: string }
        Returns: undefined
      }
      _fn_recalc_so_totals: {
        Args: { p_sales_order_id: string }
        Returns: undefined
      }
      _fn_restore_pk_columns: {
        Args: { p_table_name: string }
        Returns: string[]
      }
      _fn_smart_merge_editable_columns: {
        Args: { p_table_name: string }
        Returns: string[]
      }
      _fn_smart_merge_values_equal: {
        Args: { a: string; b: string }
        Returns: boolean
      }
      describe_login_device: { Args: { p_user_agent: string }; Returns: string }
      fn_accept_dispatch_go_ahead: {
        Args: { p_go_ahead_id: string }
        Returns: undefined
      }
      fn_accept_query_assignment: {
        Args: { p_assignment_id: string }
        Returns: undefined
      }
      fn_accept_task: { Args: { p_task_id: string }; Returns: undefined }
      fn_account_ledger: {
        Args: { p_account_id: string; p_limit: number; p_offset: number }
        Returns: {
          credit: number
          debit: number
          entry_date: string
          memo: string
          narration: string
          running: number
          total_credit: number
          total_debit: number
          total_rows: number
        }[]
      }
      fn_activity_feed: {
        Args: { p_limit: number; p_offset: number }
        Returns: {
          actor_name: string
          at: string
          detail: string
          doc_no: string
          event_type: string
          ip_address: string
          link_href: string
          summary: string
          total_rows: number
        }[]
      }
      fn_adjust_party_balance: {
        Args: {
          p_direction: string
          p_narration: string
          p_new_balance: number
          p_party_id: string
        }
        Returns: string
      }
      fn_admin_restore_delete_orphans: {
        Args: { p_rows: Json; p_table_name: string }
        Returns: number
      }
      fn_admin_restore_plan: {
        Args: { p_rows: Json; p_table_name: string }
        Returns: Json
      }
      fn_admin_restore_upsert: {
        Args: { p_mode: string; p_rows: Json; p_table_name: string }
        Returns: Json
      }
      fn_aging_bucket: { Args: { p_due: string }; Returns: string }
      fn_allocate_payment: {
        Args: { p_allocations: Json; p_payment_id: string }
        Returns: undefined
      }
      fn_amend_payment: {
        Args: {
          p_amount: number
          p_bank_account_id: string
          p_method: string
          p_party_id: string
          p_payment_date: string
          p_payment_id: string
          p_petty_cash_fund_id: string
          p_reason?: string
          p_reference_no: string
        }
        Returns: undefined
      }
      fn_amend_sales_order: {
        Args: {
          p_client_po_number: string
          p_delivery_schedule: string
          p_lines: Json
          p_payment_terms: string
          p_po_date: string
          p_reason: string
          p_sales_order_id: string
        }
        Returns: string
      }
      fn_ap_aging: {
        Args: never
        Returns: {
          bucket_1_30: number
          bucket_31_60: number
          bucket_61_90: number
          bucket_90_plus: number
          bucket_current: number
          name: string
          net: number
          opening_balance: number
          party_id: string
          total: number
          unapplied: number
        }[]
      }
      fn_approve_stock_adjustment: {
        Args: { p_adjustment_id: string }
        Returns: undefined
      }
      fn_ar_aging: {
        Args: never
        Returns: {
          bucket_1_30: number
          bucket_31_60: number
          bucket_61_90: number
          bucket_90_plus: number
          bucket_current: number
          name: string
          net: number
          opening_balance: number
          party_id: string
          total: number
          unapplied: number
        }[]
      }
      fn_bootstrap_owner: { Args: never; Returns: undefined }
      fn_can_access_doc_type: { Args: { p_type: string }; Returns: boolean }
      fn_cancel_contra_entry: {
        Args: { p_reason: string; p_transfer_id: string }
        Returns: undefined
      }
      fn_cancel_delivery_challan: {
        Args: { p_dc_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_expense: {
        Args: { p_expense_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_invoice: {
        Args: { p_invoice_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_job: {
        Args: { p_job_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_job_with_disposition: {
        Args: {
          p_include_expenses?: boolean
          p_item_id?: string
          p_job_id: string
          p_mode: string
          p_new_item?: Json
          p_qty?: number
          p_reason: string
          p_warehouse_id?: string
        }
        Returns: string
      }
      fn_cancel_payment: {
        Args: { p_payment_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_purchase_order: {
        Args: { p_purchase_order_id: string; p_reason: string }
        Returns: undefined
      }
      fn_cancel_purchase_return: {
        Args: { p_reason: string; p_return_id: string }
        Returns: undefined
      }
      fn_cancel_sales_order: {
        Args: { p_reason: string; p_sales_order_id: string }
        Returns: undefined
      }
      fn_cancel_sales_return: {
        Args: { p_reason: string; p_return_id: string }
        Returns: undefined
      }
      fn_cancel_service_delivery: {
        Args: { p_reason: string; p_service_delivery_id: string }
        Returns: undefined
      }
      fn_cancel_service_invoice: {
        Args: { p_reason: string; p_service_invoice_id: string }
        Returns: undefined
      }
      fn_cancel_service_job: {
        Args: { p_reason: string; p_service_job_id: string }
        Returns: undefined
      }
      fn_cancel_stock_transfer: {
        Args: { p_reason: string; p_transfer_id: string }
        Returns: undefined
      }
      fn_cancel_supplier_bill: {
        Args: { p_reason: string; p_supplier_bill_id: string }
        Returns: undefined
      }
      fn_cancel_task: {
        Args: { p_reason?: string; p_task_id: string }
        Returns: undefined
      }
      fn_cash_opening_balances: {
        Args: { p_before: string }
        Returns: {
          code: string
          opening: number
        }[]
      }
      fn_change_purchase_order_type: {
        Args: {
          p_linked_sales_order_id: string
          p_new_type: string
          p_purchase_order_id: string
          p_warehouse_id: string
        }
        Returns: undefined
      }
      fn_add_order_cost: {
        Args: { p_amount: number; p_cost_date: string; p_label: string; p_sales_order_id: string; p_service_job_id: string }
        Returns: string
      }
      fn_delete_order_cost: { Args: { p_id: string }; Returns: undefined }
      fn_update_order_cost: { Args: { p_amount: number; p_cost_date: string; p_id: string; p_label: string }; Returns: undefined }
      fn_set_sales_order_heading: { Args: { p_heading: string; p_sales_order_id: string }; Returns: undefined }
      fn_set_service_job_heading: { Args: { p_heading: string; p_service_job_id: string }; Returns: undefined }
      fn_close_purchase_order: {
        Args: { p_purchase_order_id: string; p_reason: string }
        Returns: undefined
      }
      fn_complete_dispatch_go_ahead: {
        Args: { p_go_ahead_id: string }
        Returns: undefined
      }
      fn_complete_query_assignment: {
        Args: { p_assignment_id: string }
        Returns: undefined
      }
      fn_complete_service_job: {
        Args: { p_service_job_id: string }
        Returns: undefined
      }
      fn_complete_task: { Args: { p_task_id: string }; Returns: undefined }
      fn_create_bank_account: {
        Args: {
          p_account_name: string
          p_account_number: string
          p_bank_name: string
          p_branch: string
          p_opening_balance?: number
          p_opening_balance_date?: string
        }
        Returns: string
      }
      fn_create_bank_account_idempotent: {
        Args: {
          p_account_name: string
          p_account_number: string
          p_bank_name: string
          p_branch: string
          p_id: string
          p_opening_balance?: number
          p_opening_balance_date?: string
        }
        Returns: string
      }
      fn_create_contra_entry: {
        Args: {
          p_amount: number
          p_from_bank_account_id: string
          p_from_petty_cash_fund_id: string
          p_from_type: string
          p_notes: string
          p_to_bank_account_id: string
          p_to_petty_cash_fund_id: string
          p_to_type: string
          p_transfer_date: string
        }
        Returns: string
      }
      fn_create_delivery_challan: {
        Args: {
          p_delivery_date: string
          p_driver_name: string
          p_lines: Json
          p_remarks: string
          p_sales_order_id: string
          p_vehicle_no: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_delivery_challan_idempotent: {
        Args: {
          p_delivery_date: string
          p_driver_name: string
          p_id: string
          p_lines: Json
          p_remarks: string
          p_sales_order_id: string
          p_vehicle_no: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_direct_sales_order: {
        Args: {
          p_business_line: string
          p_client_po_number: string
          p_confirm_duplicate?: boolean
          p_delivery_schedule: string
          p_lines: Json
          p_party_id: string
          p_payment_terms: string
          p_po_date: string
        }
        Returns: string
      }
      fn_create_dispatch_go_ahead: {
        Args: { p_delivery_challan_id: string; p_given_to: string }
        Returns: string
      }
      fn_create_expense: {
        Args: {
          p_amount: number
          p_bank_account_id: string
          p_department: string
          p_description: string
          p_expense_date: string
          p_expense_head_id: string
          p_fuel_litres?: number
          p_fuel_rate?: number
          p_job_id: string
          p_odometer_reading?: number
          p_payment_source: string
          p_petty_cash_fund_id: string
          p_responsible_user_id: string
          p_settlement_status?: string
          p_vehicle_id?: string
        }
        Returns: string
      }
      fn_create_expense_head: {
        Args: { p_code: string; p_name: string }
        Returns: string
      }
      fn_create_expense_head_idempotent: {
        Args: { p_code: string; p_id: string; p_name: string }
        Returns: string
      }
      fn_create_expense_idempotent: {
        Args: {
          p_amount: number
          p_bank_account_id: string
          p_department: string
          p_description: string
          p_expense_date: string
          p_expense_head_id: string
          p_fuel_litres?: number
          p_fuel_rate?: number
          p_id: string
          p_job_id: string
          p_odometer_reading?: number
          p_payment_source: string
          p_petty_cash_fund_id: string
          p_responsible_user_id: string
          p_settlement_status?: string
          p_vehicle_id?: string
        }
        Returns: string
      }
      fn_create_grn: {
        Args: {
          p_lines: Json
          p_purchase_order_id: string
          p_received_date: string
          p_remarks: string
          p_supplier_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_grn_idempotent: {
        Args: {
          p_id: string
          p_lines: Json
          p_purchase_order_id: string
          p_received_date: string
          p_remarks: string
          p_supplier_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_invoice: {
        Args: {
          p_invoice_date: string
          p_invoice_no?: string
          p_lines: Json
          p_sales_order_id: string
        }
        Returns: string
      }
      fn_create_invoice_idempotent: {
        Args: {
          p_id: string
          p_invoice_date: string
          p_lines: Json
          p_sales_order_id: string
        }
        Returns: string
      }
      fn_create_item_idempotent: {
        Args: {
          p_base_unit: string
          p_category: string
          p_description: string
          p_hs_code: string
          p_id: string
          p_is_stocked: boolean
          p_item_code: string
          p_reorder_level: number
          p_spec: string
          p_standard_cost: number
          p_tax_category: string
        }
        Returns: string
      }
      fn_create_job: {
        Args: {
          p_description: string
          p_job_qty: number
          p_material_lines: Json
          p_product_template_id: string
          p_required_delivery_date: string
          p_responsible_user_id: string
          p_sales_order_line_id: string
          p_start_date: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_job_idempotent: {
        Args: {
          p_description: string
          p_id: string
          p_job_qty: number
          p_material_lines: Json
          p_product_template_id: string
          p_required_delivery_date: string
          p_responsible_user_id: string
          p_sales_order_line_id: string
          p_start_date: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_party_idempotent: {
        Args: {
          p_billing_address: string
          p_cnic: string
          p_credit_days: number
          p_credit_limit: number
          p_id: string
          p_legal_name: string
          p_ntn: string
          p_party_type: string
          p_province: string
          p_strn: string
        }
        Returns: string
      }
      fn_create_payment: {
        Args: {
          p_allocations: Json
          p_amount: number
          p_bank_account_id?: string
          p_direction: string
          p_method: string
          p_notes: string
          p_party_id: string
          p_payment_date: string
          p_petty_cash_fund_id?: string
          p_reference_no: string
        }
        Returns: string
      }
      fn_create_payment_idempotent: {
        Args: {
          p_allocations: Json
          p_amount: number
          p_bank_account_id?: string
          p_direction: string
          p_id: string
          p_method: string
          p_notes: string
          p_party_id: string
          p_payment_date: string
          p_petty_cash_fund_id?: string
          p_reference_no: string
        }
        Returns: string
      }
      fn_create_payments_batch: { Args: { p_payments: Json }; Returns: Json }
      fn_create_petty_cash_fund: {
        Args: {
          p_custodian_user_id: string
          p_fund_name: string
          p_opening_balance?: number
          p_opening_balance_date?: string
        }
        Returns: string
      }
      fn_create_petty_cash_fund_idempotent: {
        Args: {
          p_custodian_user_id: string
          p_fund_name: string
          p_id: string
          p_opening_balance?: number
          p_opening_balance_date?: string
        }
        Returns: string
      }
      fn_create_product_template: {
        Args: {
          p_description: string
          p_lines: Json
          p_name: string
          p_output_item_id: string
          p_output_unit: string
          p_template_code: string
        }
        Returns: string
      }
      fn_create_product_template_idempotent: {
        Args: {
          p_description: string
          p_id: string
          p_lines: Json
          p_name: string
          p_output_item_id: string
          p_output_unit: string
          p_template_code: string
        }
        Returns: string
      }
      fn_create_purchase_order: {
        Args: {
          p_expected_delivery: string
          p_lines: Json
          p_linked_sales_order_id: string
          p_purchase_type: string
          p_supplier_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_purchase_order_idempotent: {
        Args: {
          p_expected_delivery: string
          p_id: string
          p_lines: Json
          p_linked_sales_order_id: string
          p_purchase_type: string
          p_supplier_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_purchase_return: {
        Args: {
          p_lines: Json
          p_reason: string
          p_return_date: string
          p_supplier_bill_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_purchase_return_idempotent: {
        Args: {
          p_id: string
          p_lines: Json
          p_reason: string
          p_return_date: string
          p_supplier_bill_id: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_query_assignment: {
        Args: { p_assigned_to: string; p_query_id: string }
        Returns: string
      }
      fn_create_query_idempotent: {
        Args: {
          p_id: string
          p_next_followup_at: string
          p_notes: string
          p_party_id: string
          p_query_date: string
          p_requirement: string
          p_source: string
        }
        Returns: string
      }
      fn_create_quotation: {
        Args: {
          p_delivery_terms: string
          p_lines: Json
          p_payment_terms: string
          p_query_id: string
          p_terms: string
          p_validity_date: string
        }
        Returns: string
      }
      fn_create_quotation_idempotent: {
        Args: {
          p_delivery_terms: string
          p_id: string
          p_lines: Json
          p_payment_terms: string
          p_query_id: string
          p_terms: string
          p_validity_date: string
        }
        Returns: string
      }
      fn_create_quotation_revision: {
        Args: {
          p_delivery_terms: string
          p_lines: Json
          p_payment_terms: string
          p_quotation_id: string
          p_reason: string
          p_terms: string
          p_validity_date: string
        }
        Returns: string
      }
      fn_create_po_from_quotation: {
        Args: {
          p_client_po_number: string
          p_confirm_duplicate?: boolean
          p_delivery_schedule: string
          p_lines: Json
          p_payment_terms: string
          p_po_date: string
          p_quotation_id: string
        }
        Returns: Json
      }
      fn_cancel_service_material_doc: {
        Args: { p_doc_id: string; p_reason: string }
        Returns: undefined
      }
      fn_create_site_material_doc: {
        Args: {
          p_dc_description: string
          p_doc_date: string
          p_driver_name: string
          p_job_id: string
          p_kind: string
          p_lines: Json
          p_reference: string
          p_service_job_id: string
          p_vehicle_no: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_service_material_doc: {
        Args: {
          p_doc_date: string
          p_driver_name: string
          p_kind: string
          p_lines: Json
          p_remarks: string
          p_service_job_id: string
          p_vehicle_no: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_delete_recurring_task: {
        Args: { p_id: string }
        Returns: undefined
      }
      fn_generate_recurring_tasks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      fn_save_recurring_task: {
        Args: {
          p_assigned_to: string
          p_description: string
          p_due_time: string
          p_end_date: string
          p_frequency: string
          p_id: string
          p_is_active: boolean
          p_month: number
          p_month_day: number
          p_priority: string
          p_start_date: string
          p_title: string
          p_weekdays: number[]
        }
        Returns: string
      }
      fn_set_recurring_task_active: {
        Args: { p_active: boolean; p_id: string }
        Returns: undefined
      }
      fn_create_job_with_custom: {
        Args: {
          p_custom_lines: Json
          p_description: string
          p_job_qty: number
          p_material_lines: Json
          p_product_template_id: string
          p_required_delivery_date: string
          p_responsible_user_id: string
          p_sales_order_line_id: string
          p_start_date: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_sales_order: {
        Args: {
          p_business_line: string
          p_client_po_number: string
          p_confirm_duplicate?: boolean
          p_delivery_schedule: string
          p_lines: Json
          p_payment_terms: string
          p_po_date: string
          p_quotation_id: string
        }
        Returns: string
      }
      fn_create_sales_order_idempotent: {
        Args: {
          p_business_line: string
          p_client_po_number: string
          p_confirm_duplicate?: boolean
          p_delivery_schedule: string
          p_id: string
          p_lines: Json
          p_payment_terms: string
          p_po_date: string
          p_quotation_id: string
        }
        Returns: string
      }
      fn_create_sales_return: {
        Args: {
          p_invoice_id: string
          p_lines: Json
          p_reason: string
          p_return_date: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_sales_return_idempotent: {
        Args: {
          p_id: string
          p_invoice_id: string
          p_lines: Json
          p_reason: string
          p_return_date: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_create_service_delivery: {
        Args: {
          p_delivery_date: string
          p_driver_name: string
          p_remarks: string
          p_service_job_id: string
          p_vehicle_no: string
        }
        Returns: string
      }
      fn_create_service_invoice: {
        Args: {
          p_invoice_date: string
          p_invoice_no?: string
          p_lines: Json
          p_service_job_id: string
        }
        Returns: string
      }
      fn_create_service_job: {
        Args: {
          p_asset_description: string
          p_customer_dc_date: string
          p_customer_dc_no: string
          p_party_id: string
          p_received_condition_notes: string
        }
        Returns: string
      }
      fn_create_stock_transfer: {
        Args: {
          p_from_warehouse_id: string
          p_lines: Json
          p_remarks: string
          p_to_warehouse_id: string
          p_transfer_date: string
        }
        Returns: string
      }
      fn_create_stock_transfer_idempotent: {
        Args: {
          p_from_warehouse_id: string
          p_id: string
          p_lines: Json
          p_remarks: string
          p_to_warehouse_id: string
          p_transfer_date: string
        }
        Returns: string
      }
      fn_create_supplier_bill: {
        Args: {
          p_bill_date: string
          p_grn_id: string
          p_supplier_bill_ref: string
        }
        Returns: string
      }
      fn_create_supplier_bill_idempotent: {
        Args: {
          p_bill_date: string
          p_grn_id: string
          p_id: string
          p_supplier_bill_ref: string
        }
        Returns: string
      }
      fn_create_task: {
        Args: {
          p_assigned_to: string
          p_description?: string
          p_due_date?: string
          p_priority?: string
          p_related_id?: string
          p_related_table?: string
          p_title: string
        }
        Returns: string
      }
      fn_create_task_idempotent: {
        Args: {
          p_assigned_to: string
          p_description?: string
          p_due_date?: string
          p_id: string
          p_priority?: string
          p_related_id?: string
          p_related_table?: string
          p_title: string
        }
        Returns: string
      }
      fn_create_vehicle_idempotent: {
        Args: {
          p_assigned_user_id: string
          p_assignment_date: string
          p_id: string
          p_make_model: string
          p_opening_meter_reading: number
          p_registration_no: string
          p_vehicle_no: string
          p_vehicle_type: string
        }
        Returns: string
      }
      fn_create_warehouse_idempotent: {
        Args: {
          p_address: string
          p_code: string
          p_id: string
          p_name: string
        }
        Returns: string
      }
      fn_customer_business: {
        Args: never
        Returns: {
          invoiced: number
          last_order_date: string
          name: string
          order_count: number
          order_value: number
          outstanding: number
          party_id: string
        }[]
      }
      fn_dashboard_job_status: {
        Args: { p_line: string }
        Returns: {
          client: string
          health_label: string
          id: string
          job_no: string
          progress_pct: number
          so_no: string
        }[]
      }
      fn_dashboard_payment_followups: {
        Args: never
        Returns: {
          amount: number
          client: string
          invoice_id: string
          overdue_days: number
          party_id: string
        }[]
      }
      fn_dashboard_pending_delivery: {
        Args: { p_line: string }
        Returns: {
          client: string
          days: number
          so_no: string
        }[]
      }
      fn_dashboard_trend: {
        Args: { p_from: string; p_line: string; p_to: string }
        Returns: {
          day: string
          queries: number
          quotations: number
          sales_orders: number
        }[]
      }
      fn_days_since: { Args: { p_date: string }; Returns: number }
      fn_delete_master_row: {
        Args: { p_id: string; p_table: string }
        Returns: undefined
      }
      fn_edit_purchase_order: {
        Args: {
          p_expected_delivery: string
          p_expected_revision: number
          p_lines: Json
          p_purchase_order_id: string
          p_reason: string
          p_supplier_id: string
          p_warehouse_id: string
        }
        Returns: number
      }
      fn_change_party_type: {
        Args: { p_new_type: string; p_party_id: string }
        Returns: undefined
      }
      fn_delete_party_contact: {
        Args: { p_contact_id: string }
        Returns: undefined
      }
      fn_save_party_contact: {
        Args: {
          p_contact_id: string
          p_designation: string
          p_email: string
          p_is_primary: boolean
          p_name: string
          p_party_id: string
          p_phone: string
        }
        Returns: string
      }
      fn_next_item_code: {
        Args: never
        Returns: string
      }
      fn_deliverable_sales_order_ids: {
        Args: never
        Returns: {
          id: string
        }[]
      }
      fn_deliverable_sales_orders_page: {
        Args: { p_limit: number; p_offset: number; p_search: string }
        Returns: {
          id: string
          total_rows: number
        }[]
      }
      fn_generate_daily_snapshot: { Args: { p_date?: string }; Returns: string }
      fn_get_available_service_invoice_numbers: {
        Args: never
        Returns: {
          invoice_no: string
          kind: string
        }[]
      }
      fn_get_available_invoice_numbers: {
        Args: never
        Returns: {
          invoice_no: string
          kind: string
        }[]
      }
      fn_get_next_number: { Args: { p_doc_type: string }; Returns: string }
      fn_has_write_role: { Args: never; Returns: boolean }
      fn_health_label: {
        Args: { p_promised: string; p_updated: string }
        Returns: string
      }
      fn_hr_add_holiday: {
        Args: { p_date: string; p_name: string }
        Returns: string
      }
      fn_hr_calc_day: {
        Args: {
          p_day_kind: string
          p_leave_fraction: number
          p_mark: string
          p_pairs: Json
          p_rules: Json
        }
        Returns: Json
      }
      fn_hr_can_manage: { Args: never; Returns: boolean }
      fn_hr_can_pay: { Args: never; Returns: boolean }
      fn_hr_can_prepare_salary: { Args: never; Returns: boolean }
      fn_hr_can_read: { Args: never; Returns: boolean }
      fn_hr_cancel_advance: {
        Args: { p_advance_id: string; p_reason: string }
        Returns: undefined
      }
      fn_hr_cancel_salary_payment: {
        Args: { p_reason: string; p_sheet_id: string }
        Returns: undefined
      }
      fn_hr_cancel_salary_sheet: {
        Args: { p_reason: string; p_sheet_id: string }
        Returns: undefined
      }
      fn_hr_check_rule_set: { Args: { p_rules: Json }; Returns: undefined }
      fn_hr_create_advance: {
        Args: {
          p_advance_date: string
          p_amount: number
          p_bank_account_id: string
          p_employee_id: string
          p_installment: number
          p_note: string
          p_payment_source: string
          p_petty_cash_fund_id: string
        }
        Returns: string
      }
      fn_hr_create_employee: { Args: { p: Json }; Returns: string }
      fn_hr_create_policy_group: {
        Args: {
          p_description: string
          p_effective_from: string
          p_name: string
          p_rules: Json
        }
        Returns: string
      }
      fn_hr_day_results: {
        Args: { p_employee_ids?: string[]; p_from: string; p_to: string }
        Returns: {
          attendance_id: string
          calc: Json
          check_in: string
          check_out: string
          day_kind: string
          employee_id: string
          employee_type: string
          extra_pairs: Json
          leave_fraction: number
          leave_paid: boolean
          leave_type_id: string
          mark: string
          monthly_salary: number
          note: string
          policy_group_id: string
          rules: Json
          wage_basis: string
          wage_rate: number
          work_date: string
        }[]
      }
      fn_hr_default_rules: { Args: never; Returns: Json }
      fn_hr_delete_employee_terms: {
        Args: { p_terms_id: string }
        Returns: undefined
      }
      fn_hr_delete_holiday: {
        Args: { p_holiday_id: string }
        Returns: undefined
      }
      fn_hr_delete_policy_version: {
        Args: { p_version_id: string }
        Returns: undefined
      }
      fn_hr_finalize_salary_sheet: {
        Args: { p_sheet_id: string }
        Returns: undefined
      }
      fn_hr_generate_salary_sheet: {
        Args: {
          p_from: string
          p_kind: string
          p_note: string
          p_to: string
          p_wager_cycle: string
        }
        Returns: string
      }
      fn_hr_group_rules_on: {
        Args: { p_date: string; p_group_id: string }
        Returns: Json
      }
      fn_hr_leave_balance: {
        Args: { p_employee_ids?: string[]; p_month: string }
        Returns: {
          employee_id: string
          quota: number
          remaining: number
          unpaid_extra: number
          used: number
        }[]
      }
      fn_hr_locked_employees: { Args: { p_date: string }; Returns: string[] }
      fn_hr_pay_salary_sheet: {
        Args: {
          p_bank_account_id: string
          p_paid_on: string
          p_payment_source: string
          p_petty_cash_fund_id: string
          p_sheet_id: string
        }
        Returns: undefined
      }
      fn_hr_recalculate_salary_sheet: {
        Args: { p_sheet_id: string }
        Returns: undefined
      }
      fn_hr_record_attendance_import_batch: {
        Args: { p_error_report: Json; p_row_count: number; p_status: string }
        Returns: string
      }
      fn_hr_register: {
        Args: { p_month: string }
        Returns: {
          absent: number
          codes: string[]
          employee_id: string
          half_days: number
          lates: number
          leave: number
          not_entered: number
          ot_minutes: number
          present: number
          worked_minutes: number
        }[]
      }
      fn_hr_rules_for: {
        Args: { p_date: string; p_employee_id: string }
        Returns: Json
      }
      fn_hr_save_attendance: {
        Args: { p_date: string; p_rows: Json }
        Returns: number
      }
      fn_hr_save_leave_type: {
        Args: {
          p_id: string
          p_is_active: boolean
          p_is_paid: boolean
          p_name: string
        }
        Returns: string
      }
      fn_hr_set_employee_status: {
        Args: { p_employee_id: string; p_leave_date: string; p_status: string }
        Returns: undefined
      }
      fn_hr_set_employee_terms: {
        Args: {
          p_effective_from: string
          p_employee_id: string
          p_employee_type: string
          p_monthly_salary: number
          p_policy_group_id: string
          p_reason: string
          p_rule_overrides: Json
          p_wage_basis: string
          p_wage_rate: number
        }
        Returns: string
      }
      fn_hr_set_policy_version: {
        Args: {
          p_effective_from: string
          p_group_id: string
          p_reason: string
          p_rules: Json
        }
        Returns: string
      }
      fn_hr_apply_fixed_charge: {
        Args: { p_amount: number; p_employee_ids: string[]; p_name: string }
        Returns: number
      }
      fn_hr_reload_line_charges: {
        Args: { p_line_id: string; p_sheet_id: string }
        Returns: undefined
      }
      fn_hr_set_fixed_charges: {
        Args: { p_charges: Json; p_employee_id: string }
        Returns: undefined
      }
      fn_hr_set_line_charges: {
        Args: { p_charges: Json; p_line_id: string }
        Returns: undefined
      }
      fn_hr_set_salary_adjustment: {
        Args: {
          p_advance_recovery: number
          p_bonus: number
          p_line_id: string
          p_note: string
          p_other_deduction: number
        }
        Returns: undefined
      }
      fn_hr_terms_on: {
        Args: { p_date: string; p_employee_id: string }
        Returns: {
          created_at: string
          created_by: string | null
          effective_from: string
          employee_id: string
          employee_type: string
          id: string
          monthly_salary: number | null
          policy_group_id: string
          reason: string | null
          rule_overrides: Json
          wage_basis: string | null
          wage_rate: number | null
        }
        SetofOptions: {
          from: "*"
          to: "hr_employee_terms"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fn_hr_update_employee: {
        Args: { p: Json; p_employee_id: string }
        Returns: undefined
      }
      fn_hr_update_policy_group: {
        Args: {
          p_description: string
          p_group_id: string
          p_is_active: boolean
          p_name: string
        }
        Returns: undefined
      }
      fn_hr_update_settings: {
        Args: { p_salary_journal_enabled: boolean }
        Returns: undefined
      }
      fn_hr_used_leave_types: { Args: never; Returns: string[] }
      fn_hr_validate_rules: {
        Args: { p_full: boolean; p_rules: Json }
        Returns: Json
      }
      fn_import_opening_balance: {
        Args: {
          p_amount: number
          p_as_of_date: string
          p_batch_id: string
          p_kind: string
          p_narration: string
          p_party_name: string
        }
        Returns: string
      }
      fn_import_opening_stock: {
        Args: {
          p_as_of_date: string
          p_item_code: string
          p_notes: string
          p_qty: number
          p_rate: number
          p_ref_id: string
          p_ref_table: string
          p_warehouse_code: string
        }
        Returns: string
      }
      fn_inventory_summary: {
        Args: { p_warehouse_id?: string }
        Returns: {
          combo_count: number
          reserved_combos: number
          total_value: number
        }[]
      }
      fn_invite_user: {
        Args: { p_email: string; p_full_name: string; p_role_ids: string[] }
        Returns: string
      }
      fn_invoice_allocated_amount: {
        Args: { p_invoice_id: string }
        Returns: number
      }
      fn_invoiceable_sales_order_ids: {
        Args: never
        Returns: {
          id: string
        }[]
      }
      fn_invoiceable_sales_orders_page: {
        Args: { p_limit: number; p_offset: number; p_search: string }
        Returns: {
          id: string
          total_rows: number
        }[]
      }
      fn_issue_job_material: {
        Args: { p_item_id: string; p_job_id: string; p_qty: number }
        Returns: undefined
      }
      fn_issue_job_material_idempotent: {
        Args: {
          p_id: string
          p_item_id: string
          p_job_id: string
          p_qty: number
        }
        Returns: string
      }
      fn_item_purchase_history: {
        Args: { p_item_id: string; p_limit?: number }
        Returns: {
          po_date: string
          po_id: string
          po_no: string
          rate: number
          supplier_name: string
        }[]
      }
      fn_jobs_by_health: {
        Args: {
          p_health: string
          p_limit: number
          p_offset: number
          p_status: string
        }
        Returns: {
          id: string
          total_rows: number
        }[]
      }
      fn_list_users_by_role: {
        Args: { p_role_code: string }
        Returns: {
          full_name: string
          id: string
        }[]
      }
      fn_log_login: {
        Args: { p_device?: string; p_ip?: string }
        Returns: string
      }
      fn_log_logout: { Args: { p_session_id: string }; Returns: undefined }
      fn_log_password_change: {
        Args: { p_self_change: boolean; p_subject_user_id: string }
        Returns: undefined
      }
      fn_mark_job_ready_for_dispatch: {
        Args: { p_job_id: string }
        Returns: undefined
      }
      fn_mark_notification_read: {
        Args: { p_notification_id: string }
        Returns: undefined
      }
      fn_mark_quotation_sent: {
        Args: { p_quotation_id: string }
        Returns: undefined
      }
      fn_order_health: { Args: { p_limit: number }; Returns: Json }
      fn_owner_bootstrap_already_used: { Args: never; Returns: boolean }
      fn_owner_dashboard: {
        Args: { p_from: string; p_line: string; p_to: string }
        Returns: Json
      }
      fn_owner_exists: { Args: never; Returns: boolean }
      fn_party_journal_balance: {
        Args: { p_direction: string; p_party_id: string }
        Returns: number
      }
      fn_party_ledger: {
        Args: { p_limit: number; p_offset: number; p_party_id: string }
        Returns: {
          credit: number
          debit: number
          entry_date: string
          memo: string
          narration: string
          running: number
          total_credit: number
          total_debit: number
          total_rows: number
        }[]
      }
      fn_party_outstanding: {
        Args: { p_direction: string; p_limit: number; p_party_id: string }
        Returns: {
          doc_date: string
          doc_id: string
          doc_no: string
          kind: string
          outstanding_amount: number
        }[]
      }
      fn_peek_next_number: { Args: { p_doc_type: string }; Returns: string }
      fn_pending_orders: {
        Args: { p_limit: number; p_offset: number }
        Returns: {
          client: string
          client_po_number: string
          days: number
          delivered: number
          description: string
          invoiced: number
          ordered: number
          pending_deliver: number
          pending_invoice: number
          po_date: string
          so_id: string
          so_no: string
          total_pending_deliver: number
          total_rows: number
          unit: string
        }[]
      }
      fn_post_journal_entry: {
        Args: {
          p_entry_date: string
          p_lines: Json
          p_narration: string
          p_source_id: string
          p_source_table: string
        }
        Returns: string
      }
      fn_post_journal_entry_idempotent: {
        Args: {
          p_entry_date: string
          p_id: string
          p_lines: Json
          p_narration: string
        }
        Returns: string
      }
      fn_profit_loss: {
        Args: { p_from: string; p_to: string }
        Returns: {
          account_type: string
          code: string
          name: string
          net: number
        }[]
      }
      fn_purchase_pending: {
        Args: { p_limit: number; p_offset: number }
        Returns: {
          description: string
          expected: string
          ordered: number
          overdue_days: number
          pending: number
          po_id: string
          po_no: string
          received: number
          supplier: string
          total_rows: number
          unit: string
        }[]
      }
      fn_record_dispute: {
        Args: { p_dc_id: string; p_note: string }
        Returns: undefined
      }
      fn_set_dc_project: {
        Args: { p_dc_id: string; p_project: string }
        Returns: undefined
      }
      fn_set_dc_print_details: {
        Args: { p_dc_id: string; p_line_remarks: Json; p_ref_no: string }
        Returns: undefined
      }
      fn_record_pod: {
        Args: { p_accepted_by_name: string; p_dc_id: string; p_note: string }
        Returns: undefined
      }
      fn_reject_stock_adjustment: {
        Args: { p_adjustment_id: string; p_note: string }
        Returns: undefined
      }
      fn_release_job_material: {
        Args: { p_reservation_id: string }
        Returns: undefined
      }
      fn_reopen_task: { Args: { p_task_id: string }; Returns: undefined }
      fn_request_stock_adjustment: {
        Args: {
          p_item_id: string
          p_qty_delta: number
          p_reason: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_request_stock_adjustment_idempotent: {
        Args: {
          p_id: string
          p_item_id: string
          p_qty_delta: number
          p_reason: string
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_reserve_job_material: {
        Args: {
          p_item_id: string
          p_job_id: string
          p_qty: number
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_reserve_job_material_idempotent: {
        Args: {
          p_id: string
          p_item_id: string
          p_job_id: string
          p_qty: number
          p_warehouse_id: string
        }
        Returns: string
      }
      fn_return_job_material: {
        Args: { p_item_id: string; p_job_id: string; p_qty: number }
        Returns: undefined
      }
      fn_return_job_material_idempotent: {
        Args: {
          p_id: string
          p_item_id: string
          p_job_id: string
          p_qty: number
        }
        Returns: string
      }
      fn_revoke_invite: { Args: { p_invite_id: string }; Returns: undefined }
      fn_service_invoice_allocated_amount: {
        Args: { p_service_invoice_id: string }
        Returns: number
      }
      fn_set_period_lock: { Args: { p_lock_date: string }; Returns: undefined }
      fn_set_query_status: {
        Args: { p_note: string; p_query_id: string; p_status: string }
        Returns: undefined
      }
      fn_set_role_permission: {
        Args: { p_permission_key: string; p_role_codes: string[] }
        Returns: undefined
      }
      fn_smart_merge_update: {
        Args: {
          p_base: Json
          p_changes: Json
          p_row_id: string
          p_table_name: string
        }
        Returns: Json
      }
      fn_supplier_bill_allocated_amount: {
        Args: { p_supplier_bill_id: string }
        Returns: number
      }
      fn_unbilled_stock_grn_ids: {
        Args: never
        Returns: {
          id: string
        }[]
      }
      fn_sales_order_cost_summary: {
        Args: { p_sales_order_id: string }
        Returns: Json
      }
      fn_set_invoice_details: {
        Args: {
          p_contact_person: string
          p_dc_refs: string
          p_due_date: string
          p_invoice_id: string
          p_payment_terms: string
          p_print_note: string
          p_total_weight: string
        }
        Returns: undefined
      }
      fn_set_sales_order_estimated_cost: {
        Args: { p_cost: number; p_sales_order_id: string }
        Returns: undefined
      }
      fn_update_draft_quotation: {
        Args: {
          p_delivery_terms: string
          p_lines: Json
          p_payment_terms: string
          p_quotation_id: string
          p_terms: string
          p_validity_date: string
        }
        Returns: undefined
      }
      fn_update_invoice_line_description: {
        Args: { p_description: string; p_invoice_line_id: string }
        Returns: undefined
      }
      fn_update_job_progress: {
        Args: { p_job_id: string; p_note: string; p_progress_pct: number }
        Returns: undefined
      }
      fn_update_sales_order_po_number: {
        Args: { p_id: string; p_po_number: string }
        Returns: undefined
      }
      fn_update_supplier_bill_ref: {
        Args: { p_id: string; p_ref: string }
        Returns: undefined
      }
      fn_update_task: {
        Args: {
          p_assigned_to: string
          p_description?: string
          p_due_date?: string
          p_priority?: string
          p_task_id: string
          p_title: string
        }
        Returns: undefined
      }
      has_role: { Args: { p_code: string }; Returns: boolean }
      is_owner: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
