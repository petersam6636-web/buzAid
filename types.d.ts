
// src/types/database.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// ======================================================
// DATABASE TYPES
// ======================================================

export type Database = {
  public: {
    Tables: {

      // --------------------------------------------------
      // TABLE: business_profiles
      // --------------------------------------------------
      business_profiles: {
        Row: {
          id: string;
          user_id: string;
          business_name: string;
          category: string;
          description: string | null;
          working_hours: Json | null;
          latitude: number | null;
          longitude: number | null;
          country: string | null;
          city: string | null;
          town: string | null;
          village: string | null;
          suburb: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          business_name: string;
          category: string;
          description?: string | null;
          working_hours?: Json | null;
          latitude?: number | null;
          longitude?: number | null;
          country?: string | null;
          city?: string | null;
          town?: string | null;
          village?: string | null;
          suburb?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          business_name?: string;
          category?: string;
          description?: string | null;
          working_hours?: Json | null;
          latitude?: number | null;
          longitude?: number | null;
          country?: string | null;
          city?: string | null;
          town?: string | null;
          village?: string | null;
          suburb?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: business_debts
      // --------------------------------------------------
      business_debts: {
        Row: {
          id: string;
          project_id: string;
          full_name: string;
          phone_number: string | null;
          amount: number;
          amount_paid: number;
          balance: number | null;
          description: string | null;
          due_date: string | null;
          status: "pending" | "partially_paid" | "paid";
          created_at: string;
          updated_at: string;
          service_mode: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          full_name: string;
          phone_number?: string | null;
          amount: number;
          amount_paid?: number;
          balance?: number | null;
          description?: string | null;
          due_date?: string | null;
          status?: "pending" | "partially_paid" | "paid";
          created_at?: string;
          updated_at?: string;
          service_mode?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          full_name?: string;
          phone_number?: string | null;
          amount?: number;
          amount_paid?: number;
          balance?: number | null;
          description?: string | null;
          due_date?: string | null;
          status?: "pending" | "partially_paid" | "paid";
          created_at?: string;
          updated_at?: string;
          service_mode?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: business_ledger
      // --------------------------------------------------
      business_ledger: {
        Row: {
          id: string;
          project_id: string;
          user_id: string;
          type: "sale" | "expense" | "income" | "debt";
          amount: number;
          description: string | null;
          service_mode: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          user_id: string;
          type: "sale" | "expense" | "income" | "debt";
          amount: number;
          description?: string | null;
          service_mode?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          user_id?: string;
          type?: "sale" | "expense" | "income" | "debt";
          amount?: number;
          description?: string | null;
          service_mode?: string;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: conversations
      // --------------------------------------------------
      conversations: {
        Row: {
          id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: conversation_members
      // --------------------------------------------------
      conversation_members: {
        Row: {
          id: string;
          conversation_id: string;
          user_id: string;
          project_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          user_id: string;
          project_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          user_id?: string;
          project_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: debt_payments
      // --------------------------------------------------
      debt_payments: {
        Row: {
          id: string;
          debt_id: string;
          amount: number;
          payment_method: string | null;
          note: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          debt_id: string;
          amount: number;
          payment_method?: string | null;
          note?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          debt_id?: string;
          amount?: number;
          payment_method?: string | null;
          note?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: keep_live
      // --------------------------------------------------
      keep_live: {
        Row: {
          id: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: messages
      // --------------------------------------------------
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          content: string | null;
          is_read: boolean;
          attachments: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id: string;
          content?: string | null;
          is_read?: boolean;
          attachments?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string;
          content?: string | null;
          is_read?: boolean;
          attachments?: Json | null;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: reports
      // --------------------------------------------------
      reports: {
        Row: {
          id: string;
          user_id: string;
          project_id: string;
          service_id: string | null;
          reason: string;
          description: string | null;
          status: "pending" | "reviewing" | "resolved" | "rejected";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id: string;
          service_id?: string | null;
          reason: string;
          description?: string | null;
          status?: "pending" | "reviewing" | "resolved" | "rejected";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string;
          service_id?: string | null;
          reason?: string;
          description?: string | null;
          status?: "pending" | "reviewing" | "resolved" | "rejected";
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: roles
      // --------------------------------------------------
      roles: {
        Row: {
          id: string;
          user_id: string;
          role: "customer" | "user" | "admin";
          user_name: string | null;
          photo: string | null;
          phone_number: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          role?: "customer" | "user" | "admin";
          user_name?: string | null;
          photo?: string | null;
          phone_number?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: "customer" | "user" | "admin";
          user_name?: string | null;
          photo?: string | null;
          phone_number?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: saved_businesses
      // --------------------------------------------------
      saved_businesses: {
        Row: {
          id: string;
          user_id: string;
          project_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: service_queues
      // --------------------------------------------------
      service_queues: {
        Row: {
          id: string;
          user_id: string;
          project_id: string;
          service_id: string;
          queue_code: string;
          pin_hash: string;
          served: boolean;
          served_at: string | null;
          created_at: string;
          cancelled: boolean;
          cancelled_at: string | null;
          called_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id: string;
          service_id: string;
          queue_code: string;
          pin_hash: string;
          served?: boolean;
          served_at?: string | null;
          created_at?: string;
          cancelled?: boolean;
          cancelled_at?: string | null;
          called_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string;
          service_id?: string;
          queue_code?: string;
          pin_hash?: string;
          served?: boolean;
          served_at?: string | null;
          created_at?: string;
          cancelled?: boolean;
          cancelled_at?: string | null;
          called_at?: string | null;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: service_sub
      // --------------------------------------------------
      service_sub: {
        Row: {
          id: string;
          service_id: string;
          name: string;
          description: string | null;
          price: number | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          service_id: string;
          name: string;
          description?: string | null;
          price?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          service_id?: string;
          name?: string;
          description?: string | null;
          price?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };

      // --------------------------------------------------
      // TABLE: services
      // --------------------------------------------------
      services: {
        Row: {
          id: string;
          project_id: string;
          service_name: string;
          category: string;
          description: string | null;
          price: number | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          project_id: string;
          service_name: string;
          category: string;
          description?: string | null;
          price?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          project_id?: string;
          service_name?: string;
          category?: string;
          description?: string | null;
          price?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
    };

    Views: Record<string, never>;

    Functions: {
      is_buzaid_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };

    Enums: Record<string, never>;

    CompositeTypes: Record<string, never>;
  };
};

// ======================================================
// REUSABLE TABLE TYPES
// Use these when writing Supabase queries.
// ======================================================

export type TableName = keyof Database["public"]["Tables"];

export type Tables<T extends TableName> =
  Database["public"]["Tables"][T]["Row"];

export type TablesInsert<T extends TableName> =
  Database["public"]["Tables"][T]["Insert"];

export type TablesUpdate<T extends TableName> =
  Database["public"]["Tables"][T]["Update"];

// ======================================================
// COMMON BUZAID TYPES
// ======================================================

export type UserRole = Tables<"roles">["role"];

export type QueueRecord = Tables<"service_queues">;

export type BusinessProfile = Tables<"business_profiles">;

export type BusinessService = Tables<"services">;

export type BusinessDebt = Tables<"business_debts">;

export type BusinessLedger = Tables<"business_ledger">;

export type DebtPayment = Tables<"debt_payments">;

export type ChatMessage = Tables<"messages">;

export type ReportStatus = Tables<"reports">["status"];

export type DebtStatus = Tables<"business_debts">["status"];

export type LedgerType = Tables<"business_ledger">["type"];