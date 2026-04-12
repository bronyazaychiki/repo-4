import { getSupabaseClient } from "./SupabaseClient";
import { LEADERBOARD_TABLE } from "@/domain/constants/SupabaseConstants";
import type { DifficultyType } from "@/domain/types/Difficulty";
import { LEADERBOARD_CONFIG } from "@/domain/constants/SudokuConstants";
import type { ILeaderboardRepository } from "@/domain/repositories/ILeaderboardRepository";
import { LeaderboardRecord } from "@/domain/entities/LeaderboardRecord";
import type { LeaderboardDTO } from "@/domain/dto/LeaderboardDTO";

export class LeaderboardRepository implements ILeaderboardRepository {
  async fetchTopRecords(
    rank: DifficultyType,
    limit: number = LEADERBOARD_CONFIG.MAX_RECORDS_PER_LEVEL
  ): Promise<LeaderboardRecord[]> {
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
      .from(LEADERBOARD_TABLE)
      .select("*")
      .eq("rank", rank)
      .order("score", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error fetching leaderboard:", error);
      throw error;
    }

    return (data as LeaderboardDTO[]).map((dto) => {
      const record = new LeaderboardRecord(dto.name, dto.score, dto.rank);
      (record as any).createdAt = new Date(dto.created_at);
      return record;
    });
  }

  async saveRecord(
    name: string,
    score: number,
    rank: DifficultyType
  ): Promise<LeaderboardRecord> {
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
      .from(LEADERBOARD_TABLE)
      .insert({ name, score, rank })
      .select()
      .single();

    if (error) {
      console.error("Error saving leaderboard record:", error);
      throw error;
    }

    const dto = data as LeaderboardDTO;
    const record = new LeaderboardRecord(dto.name, dto.score, dto.rank);
    (record as any).createdAt = new Date(dto.created_at);
    return record;
  }

  subscribeToChanges(callback: (records: LeaderboardRecord[]) => void): () => void {
    const supabase = getSupabaseClient();

    const subscription = supabase
      .channel("leaderboard-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: LEADERBOARD_TABLE,
        },
        () => {
          callback([]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }
}

export const leaderboardRepository = new LeaderboardRepository();
