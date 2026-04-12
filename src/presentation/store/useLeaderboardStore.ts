import { defineStore } from "pinia";
import { LocalStorage } from "@/infrastructure/storage/LocalStorage";
import { LOCAL_STORAGE } from "@/domain/constants/LocalStorageConstants";
import i18n from "@/presentation/language/i18n";
import { LeaderboardRecord } from "@/domain/entities/LeaderboardRecord";
import type { DifficultyType } from "@/domain/types/Difficulty";
import { LEADERBOARD_CONFIG } from "@/domain/constants/SudokuConstants";
import { leaderboardRepository } from "@/infrastructure/supabase/LeaderboardRepository";

const localStorage = new LocalStorage();

/**
 * Store for managing game leaderboard records with Supabase sync.
 * Handles persistence, sorting, filtering, and global sync via Supabase.
 */
export const useLeaderboardStore = defineStore("leaderboard", {
  state: () => ({
    /** List of all-time leaderboard records */
    leaders: JSON.parse(
      localStorage.getItem(LOCAL_STORAGE.LEADERS) || "[]"
    ).map((l: LeaderboardRecord) => LeaderboardRecord.fromJSON(l)),

    /** Whether the app is currently online */
    isOnline: true,

    /** Whether a sync operation is in progress */
    isSyncing: false,

    /** Last successful sync timestamp */
    lastSyncedAt: null as Date | null,

    /** Supabase real-time subscription cleanup function */
    unsubscribe: null as (() => void) | null,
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
     * Initializes the leaderboard by fetching from Supabase and setting up real-time subscription.
     */
    async initializeLeaderboard() {
      this.isSyncing = true;
      this.setupConnectivityListener();

      try {
        await this.fetchFromSupabase();
        this.subscribeToLeaderboard();
      } catch (error) {
        console.warn("Failed to connect to Supabase, using local data:", error);
        this.isOnline = false;
      } finally {
        this.isSyncing = false;
      }
    },

    /**
     * Fetches leaderboard records from Supabase for all difficulty levels.
     */
    async fetchFromSupabase() {
      this.isSyncing = true;

      try {
        const allRecords: LeaderboardRecord[] = [];
        const difficulties: DifficultyType[] = ["BEGINNER", "INTERMEDIATE", "HARD", "EXPERT"];

        for (const difficulty of difficulties) {
          const records = await leaderboardRepository.fetchTopRecords(difficulty);
          allRecords.push(...records);
        }

        if (allRecords.length > 0) {
          this.leaders = allRecords;
          this.syncStorage();
        }

        this.lastSyncedAt = new Date();
        this.isOnline = true;
      } catch (error) {
        console.error("Failed to fetch from Supabase:", error);
        this.isOnline = false;
        throw error;
      } finally {
        this.isSyncing = false;
      }
    },

    /**
     * Subscribes to real-time leaderboard updates from Supabase.
     */
    subscribeToLeaderboard() {
      if (this.unsubscribe) {
        this.unsubscribe();
      }

      this.unsubscribe = leaderboardRepository.subscribeToChanges(() => {
        this.fetchFromSupabase();
      });
    },

    /**
     * Sets up network connectivity listeners.
     */
    setupConnectivityListener() {
      if (typeof window !== "undefined") {
        window.addEventListener("online", () => {
          this.isOnline = true;
          this.retrySync();
        });
        window.addEventListener("offline", () => {
          this.isOnline = false;
        });
      }
    },

    /**
     * Retries sync when coming back online.
     */
    async retrySync() {
      if (this.isOnline && !this.unsubscribe) {
        try {
          await this.fetchFromSupabase();
          this.subscribeToLeaderboard();
        } catch (error) {
          console.warn("Retry sync failed:", error);
        }
      }
    },

    /**
     * Adds a new score record to the leaderboard and syncs with Supabase.
     * @param name - Player's name
     * @param score - Achieved score
     * @param rank - Difficulty level of the played game
     */
    async saveRecord(name: string, score: number, rank: DifficultyType) {
      const newRecord = new LeaderboardRecord(name, score, rank);
      this.leaders.push(newRecord);
      this.syncStorage();

      if (this.isOnline) {
        try {
          await leaderboardRepository.saveRecord(name, score, rank);
        } catch (error) {
          console.warn("Failed to save record to Supabase (saved locally):", error);
        }
      }
    },

    /**
     * Resets the leaderboard after user confirmation.
     * Note: This only clears local data, not Supabase data.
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

    /**
     * Cleans up subscriptions when the store is destroyed.
     */
    cleanup() {
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }
    },
  },
});
