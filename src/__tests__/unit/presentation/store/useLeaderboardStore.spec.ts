/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useLeaderboardStore } from "../../../../presentation/store/useLeaderboardStore";
import { LOCAL_STORAGE } from "../../../../domain/constants/LocalStorageConstants";
import { LeaderboardRecord } from "../../../../domain/entities/LeaderboardRecord";
import { Difficulty } from "../../../../domain/types/Difficulty";

describe("LeaderboardStore (Pinia)", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe("Initialization (Hydration)", () => {
    it("should initialize state from localStorage automatically", () => {
      const mockData = [
        { name: "Persistent Player", score: 750, rank: Difficulty.EXPERT },
      ];
      localStorage.setItem(LOCAL_STORAGE.LEADERS, JSON.stringify(mockData));

      const store = useLeaderboardStore();

      expect(store.leaders).toHaveLength(1);
      expect(store.leaders[0]).toBeInstanceOf(LeaderboardRecord);
      expect(store.leaders[0].name).toBe("Persistent Player");
    });
  });

  describe("Initialization (Edge Cases)", () => {
    it("should initialize as an empty array if localStorage is null", () => {
      localStorage.removeItem(LOCAL_STORAGE.LEADERS);

      const store = useLeaderboardStore();

      expect(store.leaders).toBeInstanceOf(Array);
      expect(store.leaders).toHaveLength(0);
    });
  });

  describe("Record Management", () => {
    it("should save a new record and sync to localStorage", () => {
      const store = useLeaderboardStore();
      const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

      store.saveRecord("Buse", 500, Difficulty.HARD);

      expect(store.leaders[0]).toBeInstanceOf(LeaderboardRecord);
      expect(store.leaders[0].name).toBe("Buse");

      expect(setItemSpy).toHaveBeenCalledWith(
        LOCAL_STORAGE.LEADERS,
        expect.stringContaining("Buse")
      );
    });
  });

  describe("Getters", () => {
    it("should filter top 3 leaders and sort them by score", () => {
      const store = useLeaderboardStore();

      store.leaders = [
        new LeaderboardRecord("High", 1000, Difficulty.HARD),
        new LeaderboardRecord("Mid", 500, Difficulty.HARD),
        new LeaderboardRecord("Low", 100, Difficulty.HARD),
        new LeaderboardRecord("Extra", 50, Difficulty.HARD),
        new LeaderboardRecord("Other", 900, Difficulty.BEGINNER),
      ];

      const hardTop3 = store.getLeadersByLevel(Difficulty.HARD);

      expect(hardTop3).toHaveLength(3);
      expect(hardTop3[0].score).toBe(1000);
      expect(hardTop3[2].score).toBe(100);
      expect(
        hardTop3.find((l: LeaderboardRecord) => l.name === "Other")
      ).toBeUndefined();
    });
  });

  describe("Cleanup", () => {
    it("should clear records and storage upon confirmation", () => {
      const store = useLeaderboardStore();
      store.leaders = [new LeaderboardRecord("Test", 100, Difficulty.BEGINNER)];

      vi.spyOn(window, "confirm").mockReturnValue(true);
      const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

      store.clearLeaderboard();

      expect(store.leaders).toHaveLength(0);
      expect(setItemSpy).toHaveBeenCalledWith(LOCAL_STORAGE.LEADERS, "[]");
    });

    it("should NOT clear records if user cancels the confirmation", () => {
      const store = useLeaderboardStore();
      const initialRecord = new LeaderboardRecord(
        "Protective User",
        100,
        Difficulty.BEGINNER
      );
      store.leaders = [initialRecord];

      vi.spyOn(window, "confirm").mockReturnValue(false);
      const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

      store.clearLeaderboard();

      expect(store.leaders).toHaveLength(1);
      expect(store.leaders[0].name).toBe("Protective User");
      expect(setItemSpy).not.toHaveBeenCalled();
    });

    it("should clear records if user confirms (Existing Branch)", () => {
      const store = useLeaderboardStore();
      store.leaders = [
        new LeaderboardRecord("Deletable", 100, Difficulty.BEGINNER),
      ];

      vi.spyOn(window, "confirm").mockReturnValue(true);

      store.clearLeaderboard();

      expect(store.leaders).toHaveLength(0);
    });
  });
});
