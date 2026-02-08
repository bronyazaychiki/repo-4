/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useScoreStore } from "../../../../presentation/store/useScoreStore";
import { GAME_RULES } from "../../../../domain/constants/SudokuConstants";

describe("ScoreStore (Pinia) - High Coverage", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.restoreAllMocks();
  });

  describe("Timer Logic (Lines 26-32 Coverage)", () => {
    it("should clear existing interval when startTimer is called multiple times (Line 26)", () => {
      const scoreStore = useScoreStore();
      const clearIntervalSpy = vi.spyOn(window, "clearInterval");

      scoreStore.startTimer();
      scoreStore.startTimer();

      expect(clearIntervalSpy).toHaveBeenCalled();
      expect(scoreStore.timerInterval).not.toBeNull();
    });

    it("should clear interval and set to null when stopTimer is called (Line 32)", () => {
      const scoreStore = useScoreStore();
      const clearIntervalSpy = vi.spyOn(window, "clearInterval");

      scoreStore.startTimer();
      scoreStore.stopTimer();

      expect(clearIntervalSpy).toHaveBeenCalled();
      expect(scoreStore.timerInterval).toBeNull();
    });

    it("should clear interval when resetScore is called", () => {
      const scoreStore = useScoreStore();
      const clearIntervalSpy = vi.spyOn(window, "clearInterval");

      scoreStore.startTimer();
      scoreStore.resetScore();

      expect(clearIntervalSpy).toHaveBeenCalled();
      expect(scoreStore.timerInterval).toBeNull();
      expect(scoreStore.elapsedSeconds).toBe(0);
    });
  });

  describe("Hint Logic Edge Cases", () => {
    it("should not apply penalty if MAX_HINTS is reached", () => {
      const scoreStore = useScoreStore();
      scoreStore.hintsUsed = GAME_RULES.MAX_HINTS;
      scoreStore.currentPoints = 100;

      scoreStore.applyHint();

      expect(scoreStore.currentPoints).toBe(100);
      expect(scoreStore.hintsUsed).toBe(GAME_RULES.MAX_HINTS);
    });

    it("should apply progressive penalty (3 + hintsUsed)", () => {
      const scoreStore = useScoreStore();
      scoreStore.currentPoints = 100;

      scoreStore.applyHint();
      expect(scoreStore.currentPoints).toBe(97);

      scoreStore.applyHint();
      expect(scoreStore.currentPoints).toBe(93);
    });
  });

  describe("Final Score Calculation", () => {
    it("should not allow negative time bonus", () => {
      const scoreStore = useScoreStore();
      scoreStore.currentPoints = 100;
      scoreStore.elapsedSeconds = GAME_RULES.TIME_CONSTANT + 100;

      scoreStore.calculateFinalScore();

      expect(scoreStore.currentPoints).toBe(100);
    });

    it("should apply positive time bonus correctly", () => {
      const scoreStore = useScoreStore();
      scoreStore.currentPoints = 100;
      scoreStore.elapsedSeconds = 100;

      scoreStore.calculateFinalScore();

      expect(scoreStore.currentPoints).toBe(500);
    });
  });
});
