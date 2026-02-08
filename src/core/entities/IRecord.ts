import type { DifficultyType } from "../../domain/types/Difficulty";

export interface IRecord {
  name: string;
  score: number;
  rank: DifficultyType;
  createdAt: Date;
}
