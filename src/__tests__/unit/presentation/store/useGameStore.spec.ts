/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useGameStore } from "../../../../presentation/store/useGameStore";
import { useScoreStore } from "../../../../presentation/store/useScoreStore";
import { GameStatus } from "../../../../domain/types/GameStatus";
import { Difficulty } from "../../../../domain/types/Difficulty";

describe("useGameStore Full Branch Coverage", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  describe("togglePause Branching", () => {
    it("should cover all branches in togglePause", () => {
      const gameStore = useGameStore();
      const scoreStore = useScoreStore();
      const stopSpy = vi.spyOn(scoreStore, "stopTimer");
      const startSpy = vi.spyOn(scoreStore, "startTimer");

      gameStore.status = GameStatus.WON;
      gameStore.togglePause();
      expect(stopSpy).not.toHaveBeenCalled();

      gameStore.status = GameStatus.IDLE;
      gameStore.togglePause();
      expect(stopSpy).not.toHaveBeenCalled();

      gameStore.status = GameStatus.PLAYING;
      gameStore.togglePause();
      expect(gameStore.status).toBe(GameStatus.PAUSED);
      expect(stopSpy).toHaveBeenCalled();

      gameStore.togglePause();
      expect(gameStore.status).toBe(GameStatus.PLAYING);
      expect(startSpy).toHaveBeenCalled();

      gameStore.togglePause(true);
      expect(gameStore.status).toBe(GameStatus.PAUSED);

      gameStore.togglePause(false);
      expect(gameStore.status).toBe(GameStatus.PLAYING);
    });
  });

  describe("Draft Mode Branching", () => {
    it("should cover toggleDraftMode branches", () => {
      const gameStore = useGameStore();
      gameStore.grid = [
        { value: 1, isFixed: false, isDraft: true, isInvalid: false } as any,
        { value: 2, isFixed: true, isDraft: true, isInvalid: false } as any,
      ];

      gameStore.toggleDraftMode();
      expect(gameStore.isDraftMode).toBe(true);

      gameStore.toggleDraftMode();
      expect(gameStore.isDraftMode).toBe(false);
      expect(gameStore.grid[0]!.value).toBeNull();
      expect(gameStore.grid[1]!.value).toBe(2);
    });
  });

  describe("Undo/Redo Logic & History", () => {
    it("should cover undo and redo branches completely", () => {
      const gameStore = useGameStore();

      gameStore.grid = [
        {
          value: null,
          isInvalid: false,
          isDraft: false,
          actualValue: 5,
          isFixed: false,
        } as any,
      ];

      gameStore.undo();
      expect(gameStore.redoStack).toHaveLength(0);

      gameStore.saveStep(0);
      gameStore.grid[0].value = 5;

      gameStore.undo();
      expect(gameStore.grid[0].value).toBeNull();
      expect(gameStore.redoStack).toHaveLength(1);
      expect(gameStore.redoStack[0].oldValue).toBe(5);

      gameStore.redo();
      expect(gameStore.grid[0].value).toBe(5);
      expect(gameStore.undoStack).toHaveLength(1);
    });

    it("should cover saveStep logic and branch skipping", () => {
      const gameStore = useGameStore();
      gameStore.grid = [{ value: 1, isDraft: false } as any];

      gameStore.grid[0].isDraft = true;
      gameStore.saveStep(0);
      expect(gameStore.undoStack).toHaveLength(0);

      gameStore.grid[0].isDraft = false;
      gameStore.saveStep(0);
      expect(gameStore.undoStack).toHaveLength(1);

      gameStore.saveStep(0);
      expect(gameStore.undoStack).toHaveLength(1);

      gameStore.redoStack = [{ index: 0 } as any];
      gameStore.grid[0].value = 2;
      gameStore.saveStep(0);
      expect(gameStore.redoStack).toHaveLength(0);
    });
  });

  describe("checkGameEnd Branching", () => {
    it("should cover all win condition branches", () => {
      const gameStore = useGameStore();
      const scoreStore = useScoreStore();
      const calcScoreSpy = vi.spyOn(scoreStore, "calculateFinalScore");

      gameStore.grid = [{ value: 1, actualValue: 2 }] as any;
      gameStore.checkGameEnd();
      expect(gameStore.status).not.toBe(GameStatus.WON);

      gameStore.grid = [{ value: 2, actualValue: 2 }] as any;
      gameStore.status = GameStatus.PAUSED;
      gameStore.checkGameEnd();
      expect(gameStore.status).toBe(GameStatus.PAUSED);

      gameStore.status = GameStatus.PLAYING;
      gameStore.undoStack = ["history"];
      gameStore.checkGameEnd();
      expect(gameStore.status).toBe(GameStatus.WON);
      expect(gameStore.undoStack).toHaveLength(0);
      expect(calcScoreSpy).toHaveBeenCalled();
    });
  });

  describe("createNewGame Branching", () => {
    it("should reset all stacks and call score actions", () => {
      const gameStore = useGameStore();
      const scoreStore = useScoreStore();
      const resetSpy = vi.spyOn(scoreStore, "resetScore");

      gameStore.createNewGame(Difficulty.BEGINNER);

      expect(gameStore.grid.length).toBe(81);
      expect(gameStore.undoStack).toHaveLength(0);
      expect(gameStore.scoredCellIndices).toHaveLength(0);
      expect(resetSpy).toHaveBeenCalled();
    });
  });
});
