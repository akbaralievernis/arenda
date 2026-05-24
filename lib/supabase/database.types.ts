/**
 * Placeholder typings for the Supabase schema.
 * Replace this file with the output of:
 *   npx supabase gen types typescript --project-id <ref> --schema public > lib/supabase/database.types.ts
 */
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          role: "admin" | "client";
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          role?: "admin" | "client";
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
    };
    Enums: {
      user_role: "admin" | "client";
      car_status: "available" | "rented" | "service";
      booking_status: "pending" | "confirmed" | "cancelled" | "completed";
    };
  };
};
