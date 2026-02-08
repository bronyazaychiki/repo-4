import { describe, it, expect } from "vitest";
import { LeaderboardRecord } from "../../../../domain/entities/LeaderboardRecord";
import { Difficulty } from "../../../../domain/types/Difficulty";

describe("LeaderboardRecord Entity", () => {
  describe("Constructor", () => {
    it("should create a valid instance with provided values", () => {
      const name = "Buse";
      const score = 500;
      const rank = Difficulty.HARD;

      const record = new LeaderboardRecord(name, score, rank);

      expect(record.name).toBe(name);
      expect(record.score).toBe(score);
      expect(record.rank).toBe(rank);
      expect(record.id).toBeDefined();
      expect(record.createdAt).toBeInstanceOf(Date);
    });
  });

  describe("fromJSON (Static Factory Method)", () => {
    it("should create an instance from plain object without createdAt", () => {
      const data = {
        name: "Test Player",
        score: 100,
        rank: Difficulty.BEGINNER,
      };

      const record = LeaderboardRecord.fromJSON(data);

      expect(record.name).toBe(data.name);
      expect(record.rank).toBe(data.rank);
      expect(record.createdAt).toBeInstanceOf(Date);
    });

    it("should correctly hydrate createdAt from string date (Line 25 Coverage)", () => {
      const pastDate = "2024-01-01T12:00:00.000Z";
      const data = {
        name: "Legacy Player",
        score: 999,
        rank: Difficulty.EXPERT,
        createdAt: pastDate,
      };

      const record = LeaderboardRecord.fromJSON(data);

      expect(record.createdAt).toBeInstanceOf(Date);
      expect(record.createdAt.toISOString()).toBe(pastDate);
    });

    it("should handle invalid date string gracefully", () => {
      const data = {
        name: "Invalid Date Player",
        score: 10,
        rank: Difficulty.BEGINNER,
        createdAt: "not-a-date",
      };

      const record = LeaderboardRecord.fromJSON(data);

      expect(record.createdAt).toBeInstanceOf(Date);
    });
  });
});
