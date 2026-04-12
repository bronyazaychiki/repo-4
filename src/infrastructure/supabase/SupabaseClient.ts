import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "@/domain/constants/SupabaseConstants";

let supabaseClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!supabaseClient) {
    supabaseClient = createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY);
  }
  return supabaseClient;
}
