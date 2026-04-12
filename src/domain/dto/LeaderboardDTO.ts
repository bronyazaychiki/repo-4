import type { DifficultyType } from "@/domain/types/Difficulty";

/**
 * Data Transfer Object for leaderboard records from external sources (e.g., Supabase).
 * Used to transform raw database data into domain entities.
 */
export interface LeaderboardDTO {
  id: string;
  name: string;
  score: number;
  rank: DifficultyType;
  created_at: string;
}
