import { defineStore } from "pinia";
import { LocalStorage } from "../../infrastructure/storage/LocalStorage";
import { LOCAL_STORAGE } from "../../domain/constants/LocalStorageConstants";
import i18n from "../language/i18n";
import { LeaderboardRecord } from "../../domain/entities/LeaderboardRecord";
import type { DifficultyType } from "@/domain/types/Difficulty";
import { LEADERBOARD_CONFIG } from "@/domain/constants/SudokuConstants";

const localStorage = new LocalStorage();

/**
 * Store for managing game leaderboard records.
 * Handles persistence, sorting, and filtering of high scores.
 */
export const useLeaderboardStore = defineStore("leaderboard", {
  state: () => ({
    /** List of all-time leaderboard records */
    leaders: JSON.parse(
      localStorage.getItem(LOCAL_STORAGE.LEADERS) || "[]"
    ).map((l: LeaderboardRecord) => LeaderboardRecord.fromJSON(l)),
  }),

  getters: {
    /**
     * Filters and sorts leaders by a specific difficulty level.
     * @param level - The difficulty level to filter by
     * @returns A sorted array of top records for the given level
     */
    getLeadersByLevel: (state) => (level: DifficultyType) => {
      return state.leaders
        .filter((l: LeaderboardRecord) => l.rank === level)
        .sort((a: LeaderboardRecord, b: LeaderboardRecord) => b.score - a.score)
        .slice(0, LEADERBOARD_CONFIG.MAX_RECORDS_PER_LEVEL);
    },
  },
  actions: {
    /**
     * Adds a new score record to the leaderboard and syncs with storage.
     * @param name - Player's name
     * @param score - Achieved score
     * @param rank - Difficulty level of the played game
     */
    saveRecord(name: string, score: number, rank: DifficultyType) {
      const newRecord = new LeaderboardRecord(name, score, rank);
      this.leaders.push(newRecord);
      this.syncStorage();
    },

    /**
     * Resets the leaderboard after user confirmation.
     */
    clearLeaderboard() {
      const confirmMessage = i18n.global.t("leaderboard.confirmReset");
      if (confirm(confirmMessage)) {
        this.leaders = [];
        this.syncStorage();
      }
    },

    /**
     * Synchronizes the current state of leaders with LocalStorage.
     * @private
     */
    syncStorage() {
      localStorage.setItem(LOCAL_STORAGE.LEADERS, JSON.stringify(this.leaders));
    },
  },
});
