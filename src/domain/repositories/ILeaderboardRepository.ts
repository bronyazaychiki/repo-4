import type { LeaderboardRecord } from "@/domain/entities/LeaderboardRecord";
import type { DifficultyType } from "@/domain/types/Difficulty";

export interface ILeaderboardRepository {
  fetchTopRecords(rank: DifficultyType, limit?: number): Promise<LeaderboardRecord[]>;
  saveRecord(name: string, score: number, rank: DifficultyType): Promise<LeaderboardRecord>;
  subscribeToChanges(callback: (records: LeaderboardRecord[]) => void): () => void;
}
