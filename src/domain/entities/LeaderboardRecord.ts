import { BaseEntity } from "../../core/base/BaseEntity";
import type { DifficultyType } from "../../domain/types/Difficulty";
import type { IRecord } from "../../core/entities/IRecord";

/**
 * Entity representing a single entry on the game's leaderboard.
 * Extends BaseEntity to inherit common metadata like unique IDs and timestamps.
 */
export class LeaderboardRecord extends BaseEntity implements IRecord {
  /** The name or nickname provided by the player */
  public readonly name: string;
  
  /** The total score achieved by the player in the game session */
  public readonly score: number;
  
  /** The difficulty level at which the score was achieved */
  public readonly rank: DifficultyType;

  /**
   * Creates a new LeaderboardRecord instance.
   * @param name - Player's name
   * @param score - Achieved points
   * @param rank - Difficulty level of the session
   */
  constructor(name: string, score: number, rank: DifficultyType) {
    super();
    this.name = name;
    this.score = score;
    this.rank = rank;
  }

  /**
   * Factory method to reconstruct a LeaderboardRecord from a plain JavaScript object.
   * Primarily used when retrieving data from persistence layers like LocalStorage.
   * @param data - The raw data object (usually from JSON.parse)
   * @returns {LeaderboardRecord} A new instance with restored date and properties
   */
  static fromJSON(data: any): LeaderboardRecord {
    const record = new LeaderboardRecord(
      data.name,
      data.score,
      data.rank as DifficultyType
    );

    // Restore the createdAt date if it exists in the raw data
    if (data.createdAt) {
      (record as any).createdAt = new Date(data.createdAt);
    }

    return record;
  }
}