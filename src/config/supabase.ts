import { createClient, SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL as string | undefined;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE as
  | string
  | undefined;

let supabaseInstance: SupabaseClient | null = null;

export const getSupabase = () => {
  if (!supabaseInstance) {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE) {
      throw new Error(
        "Supabase is not configured. Provide SUPABASE_URL and SUPABASE_SERVICE_ROLE."
      );
    }
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE);
  }
  return supabaseInstance;
};

// Backward-compat named export used in services
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as any)[prop];
  },
});
