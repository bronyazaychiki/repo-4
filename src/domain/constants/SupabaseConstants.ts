export const SUPABASE_CONFIG = {
  URL: import.meta.env.VITE_SUPABASE_URL as string,
  ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY as string,
} as const;

export const LEADERBOARD_TABLE = "leaderboard_records";
