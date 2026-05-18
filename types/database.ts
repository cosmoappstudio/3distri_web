export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type QuoteStatus =
  | "pending"
  | "reviewing"
  | "quoted"
  | "accepted"
  | "rejected";

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          short_description: string | null;
          price_per_unit: string | null;
          min_order_quantity: number | null;
          images: string[] | null;
          materials: string[] | null;
          colors: string[] | null;
          category: string | null;
          tags: string[] | null;
          is_published: boolean | null;
          metadata: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description?: string | null;
          short_description?: string | null;
          price_per_unit?: string | null;
          min_order_quantity?: number | null;
          images?: string[] | null;
          materials?: string[] | null;
          colors?: string[] | null;
          category?: string | null;
          tags?: string[] | null;
          is_published?: boolean | null;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          description?: string | null;
          short_description?: string | null;
          price_per_unit?: string | null;
          min_order_quantity?: number | null;
          images?: string[] | null;
          materials?: string[] | null;
          colors?: string[] | null;
          category?: string | null;
          tags?: string[] | null;
          is_published?: boolean | null;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      quotes: {
        Row: {
          id: string;
          customer_name: string;
          customer_email: string;
          company_name: string | null;
          phone: string | null;
          product_id: string | null;
          product_name: string;
          quantity: number;
          material: string;
          color: string;
          infill_percentage: number | null;
          layer_height: string | null;
          notes: string | null;
          stl_file_url: string | null;
          status: QuoteStatus | string;
          admin_notes: string | null;
          quoted_price: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          customer_email: string;
          company_name?: string | null;
          phone?: string | null;
          product_id?: string | null;
          product_name: string;
          quantity: number;
          material: string;
          color: string;
          infill_percentage?: number | null;
          layer_height?: string | null;
          notes?: string | null;
          stl_file_url?: string | null;
          status?: QuoteStatus | string;
          admin_notes?: string | null;
          quoted_price?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          customer_email?: string;
          company_name?: string | null;
          phone?: string | null;
          product_id?: string | null;
          product_name?: string;
          quantity?: number;
          material?: string;
          color?: string;
          infill_percentage?: number | null;
          layer_height?: string | null;
          notes?: string | null;
          stl_file_url?: string | null;
          status?: QuoteStatus | string;
          admin_notes?: string | null;
          quoted_price?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          value: string | null;
          updated_at: string;
        };
        Insert: {
          key: string;
          value?: string | null;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}

export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type QuoteRow = Database["public"]["Tables"]["quotes"]["Row"];
export type SiteSettingRow = Database["public"]["Tables"]["site_settings"]["Row"];
