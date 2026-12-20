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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      customers: {
        Row: {
          address: string | null
          created_at: string
          full_name: string
          id: string
          is_recurring: boolean
          neighborhood: string
          plan: Database["public"]["Enums"]["plan_type"]
          updated_at: string
          whatsapp: string
          whatsapp_consent_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          full_name: string
          id?: string
          is_recurring?: boolean
          neighborhood: string
          plan?: Database["public"]["Enums"]["plan_type"]
          updated_at?: string
          whatsapp: string
          whatsapp_consent_at?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          full_name?: string
          id?: string
          is_recurring?: boolean
          neighborhood?: string
          plan?: Database["public"]["Enums"]["plan_type"]
          updated_at?: string
          whatsapp?: string
          whatsapp_consent_at?: string | null
        }
        Relationships: []
      }
      deliveries: {
        Row: {
          address: string
          created_at: string
          customer_id: string
          delivered_at: string | null
          id: string
          neighborhood: string
          partner_market: string
          quote_request_id: string
          scheduled_for: string
          status: Database["public"]["Enums"]["delivery_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          customer_id: string
          delivered_at?: string | null
          id?: string
          neighborhood: string
          partner_market: string
          quote_request_id: string
          scheduled_for: string
          status?: Database["public"]["Enums"]["delivery_status"]
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          customer_id?: string
          delivered_at?: string | null
          id?: string
          neighborhood?: string
          partner_market?: string
          quote_request_id?: string
          scheduled_for?: string
          status?: Database["public"]["Enums"]["delivery_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deliveries_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveries_quote_request_id_fkey"
            columns: ["quote_request_id"]
            isOneToOne: false
            referencedRelation: "quote_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      quote_request_items: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          product_name: string
          quantity: number
          quote_request_id: string
          sort_order: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          product_name: string
          quantity: number
          quote_request_id: string
          sort_order?: number
          unit?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          product_name?: string
          quantity?: number
          quote_request_id?: string
          sort_order?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_request_items_quote_request_id_fkey"
            columns: ["quote_request_id"]
            isOneToOne: false
            referencedRelation: "quote_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_requests: {
        Row: {
          created_at: string
          customer_id: string | null
          customer_name: string
          id: string
          is_recurring: boolean
          kit: Database["public"]["Enums"]["kit_type"]
          neighborhood: string
          plan: Database["public"]["Enums"]["plan_type"]
          status: Database["public"]["Enums"]["quote_status"]
          updated_at: string
          whatsapp: string
          whatsapp_consent_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          customer_name: string
          id?: string
          is_recurring?: boolean
          kit?: Database["public"]["Enums"]["kit_type"]
          neighborhood: string
          plan?: Database["public"]["Enums"]["plan_type"]
          status?: Database["public"]["Enums"]["quote_status"]
          updated_at?: string
          whatsapp: string
          whatsapp_consent_at?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          customer_name?: string
          id?: string
          is_recurring?: boolean
          kit?: Database["public"]["Enums"]["kit_type"]
          neighborhood?: string
          plan?: Database["public"]["Enums"]["plan_type"]
          status?: Database["public"]["Enums"]["quote_status"]
          updated_at?: string
          whatsapp?: string
          whatsapp_consent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quote_requests_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      reminders: {
        Row: {
          attempts: number
          created_at: string
          customer_id: string
          delivery_id: string
          due_at: string
          id: string
          last_error: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["message_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          customer_id: string
          delivery_id: string
          due_at: string
          id?: string
          last_error?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          customer_id?: string
          delivery_id?: string
          due_at?: string
          id?: string
          last_error?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reminders_delivery_id_fkey"
            columns: ["delivery_id"]
            isOneToOne: true
            referencedRelation: "deliveries"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_outbound_messages: {
        Row: {
          created_at: string
          id: string
          language_code: string
          last_error: string | null
          provider_message_id: string | null
          recipient_whatsapp: string
          reminder_id: string | null
          status: Database["public"]["Enums"]["message_status"]
          status_history: NonNullable<Json>
          template_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language_code?: string
          last_error?: string | null
          provider_message_id?: string | null
          recipient_whatsapp: string
          reminder_id?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          status_history?: NonNullable<Json>
          template_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          language_code?: string
          last_error?: string | null
          provider_message_id?: string | null
          recipient_whatsapp?: string
          reminder_id?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          status_history?: NonNullable<Json>
          template_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_outbound_messages_reminder_id_fkey"
            columns: ["reminder_id"]
            isOneToOne: false
            referencedRelation: "reminders"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_webhook_events: {
        Row: {
          attempts: number
          delivery_id: string
          event: string
          id: string
          payload: NonNullable<Json>
          process_after: string
          processed_at: string | null
          processing_error: string | null
          received_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          delivery_id: string
          event: string
          id?: string
          payload: NonNullable<Json>
          process_after?: string
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Update: {
          attempts?: number
          delivery_id?: string
          event?: string
          id?: string
          payload?: NonNullable<Json>
          process_after?: string
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      convert_quote_request: { Args: { p_quote_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
      delivery_status: "Agendada" | "Em Rota" | "Entregue"
      kit_type: "couple" | "small_family" | "large_family" | "custom"
      message_status:
        | "pending"
        | "processing"
        | "accepted"
        | "sent"
        | "delivered"
        | "read"
        | "failed"
        | "cancelled"
      plan_type: "free" | "pro"
      quote_status:
        | "Novo Lead"
        | "Em Cotação"
        | "Orçamento Enviado"
        | "Fechado"
        | "Cancelado"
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
    Enums: {
      app_role: ["admin"],
      delivery_status: ["Agendada", "Em Rota", "Entregue"],
      kit_type: ["couple", "small_family", "large_family", "custom"],
      message_status: [
        "pending",
        "processing",
        "accepted",
        "sent",
        "delivered",
        "read",
        "failed",
        "cancelled",
      ],
      plan_type: ["free", "pro"],
      quote_status: [
        "Novo Lead",
        "Em Cotação",
        "Orçamento Enviado",
        "Fechado",
        "Cancelado",
      ],
    },
  },
} as const
