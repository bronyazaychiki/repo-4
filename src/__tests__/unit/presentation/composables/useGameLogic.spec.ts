import { describe, it, expect, beforeEach, vi } from "vitest";
import { useGameLogic } from "../../../../presentation/composables/useGameLogic";
import { useScoreStore } from "../../../../presentation/store/useScoreStore";
import { useGameStore } from "../../../../presentation/store/useGameStore";
import { GameStatus } from "../../../../domain/types/GameStatus";
import { createTestingPinia } from "@pinia/testing";
import { reactive } from "vue";

describe("useGameLogic Composable (High Coverage)", () => {
  let gameStore: any;
  let scoreStore: any;

  beforeEach(() => {
    createTestingPinia({ createSpy: vi.fn, stubActions: false });
    gameStore = useGameStore();
    scoreStore = useScoreStore();

    gameStore.grid = reactive([
      {
        value: null,
        actualValue: 5,
        isFixed: false,
        isInvalid: false,
        isDraft: false,
      },
      {
        value: 1,
        actualValue: 1,
        isFixed: true,
        isInvalid: false,
        isDraft: false,
      },
      {
        value: 2,
        actualValue: 2,
        isFixed: false,
        isInvalid: false,
        isDraft: false,
      },
    ]);
    gameStore.status = GameStatus.PLAYING;
    gameStore.scoredCellIndices = [];
    gameStore.isDraftMode = false;
  });

  describe("handleCellInput Logic Branches", () => {
    it("should return early if cell is already correctly filled and valid", () => {
      const { handleCellInput } = useGameLogic();

      handleCellInput(2, 5);

      expect(gameStore.grid[2].value).toBe(2);
      expect(gameStore.saveStep).not.toHaveBeenCalled();
    });

    it("should handle Draft Mode toggle and input", () => {
      const { handleCellInput } = useGameLogic();
      gameStore.isDraftMode = true;

      handleCellInput(0, 9);
      expect(gameStore.grid[0].value).toBe(9);
      expect(gameStore.grid[0].isDraft).toBe(true);

      handleCellInput(0, null);
      expect(gameStore.grid[0].value).toBe(null);
      expect(gameStore.grid[0].isDraft).toBe(false);
      expect(gameStore.saveStep).toHaveBeenCalled();
    });

    it("should not allow input if the digit is already completed", () => {
      const { handleCellInput, completedDigits } = useGameLogic();

      const fullGrid = [];
      for (let i = 0; i < 9; i++) {
        fullGrid.push({
          value: 1,
          actualValue: 1,
          isInvalid: false,
          isFixed: false,
        });
      }
      gameStore.grid = reactive(fullGrid);

      handleCellInput(0, 1);

      expect(gameStore.saveStep).not.toHaveBeenCalled();
    });

    it("should clear invalid state when inputting null", () => {
      const { handleCellInput } = useGameLogic();
      gameStore.grid[0].isInvalid = true;
      gameStore.grid[0].value = 9;

      handleCellInput(0, null);

      expect(gameStore.grid[0].isInvalid).toBe(false);
      expect(gameStore.grid[0].value).toBe(null);
      expect(gameStore.saveStep).toHaveBeenCalled();
    });
  });

  describe("requestHint Edge Cases", () => {
    it("should mark hinted cell as fixed and hint", () => {
      const { requestHint } = useGameLogic();
      gameStore.grid[0].value = null;

      requestHint();

      const hintedCell = gameStore.grid[0];
      expect(hintedCell.value).toBe(hintedCell.actualValue);
      expect(hintedCell.isFixed).toBe(true);
      expect(hintedCell.isHint).toBe(true);
    });
  });

  describe("handleCellInput Coverage Improvements", () => {
    it("should return early for null input if cell is already null", () => {
      const { handleCellInput } = useGameLogic();
      gameStore.grid[0].value = null;

      handleCellInput(0, null);
      expect(gameStore.saveStep).not.toHaveBeenCalled();
    });

    it("should return early if inputting same invalid value", () => {
      const { handleCellInput } = useGameLogic();
      gameStore.grid[0].value = 9;
      gameStore.grid[0].isInvalid = true;

      handleCellInput(0, 9);
      expect(gameStore.saveStep).not.toHaveBeenCalled();
    });

    it("should handle incorrect move and trigger error penalty", () => {
      const { handleCellInput } = useGameLogic();
      const incorrectValue = 9;

      handleCellInput(0, incorrectValue);

      expect(gameStore.grid[0].value).toBe(incorrectValue);
      expect(gameStore.grid[0].isInvalid).toBe(true);
      expect(scoreStore.handleErrorMove).toHaveBeenCalled();
    });

    it("should award points for first-time correct move", () => {
      const { handleCellInput } = useGameLogic();
      const correctValue = 5;

      handleCellInput(0, correctValue);

      expect(gameStore.grid[0].isInvalid).toBe(false);
      expect(scoreStore.handleCorrectMove).toHaveBeenCalled();
      expect(gameStore.scoredCellIndices).toContain(0);
    });

    it("should NOT award points if cell was already scored", () => {
      const { handleCellInput } = useGameLogic();
      gameStore.scoredCellIndices = [0];

      handleCellInput(0, 5);
      expect(scoreStore.handleCorrectMove).not.toHaveBeenCalled();
    });
  });

  describe("requestHint Coverage Improvements", () => {
    it("should return early if max hints are reached", () => {
      const { requestHint } = useGameLogic();
      scoreStore.hintsUsed = 10;

      requestHint();
      expect(scoreStore.applyHint).not.toHaveBeenCalled();
    });

    it("should find and fill an invalid cell as priority for hint", () => {
      const { requestHint } = useGameLogic();
      gameStore.grid.forEach((c: any) => (c.value = 1));
      gameStore.grid[0].isInvalid = true;

      requestHint();

      expect(gameStore.grid[0].value).toBe(gameStore.grid[0].actualValue);
      expect(gameStore.grid[0].isInvalid).toBe(false);
    });
  });

  describe("completedDigits Computed Coverage", () => {
    it("should correctly identify completed digits", () => {
      const { completedDigits } = useGameLogic();

      const fullGrid = Array.from({ length: 9 }, () => ({
        value: 1,
        actualValue: 1,
        isInvalid: false,
      }));
      gameStore.grid = reactive(fullGrid);

      expect(completedDigits.value).toContain(1);
    });
  });
});
