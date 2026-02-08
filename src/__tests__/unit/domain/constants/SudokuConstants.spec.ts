import { describe, it, expect } from "vitest";
import { 
  GRID_CONFIG, 
  DIFFICULTY_CONFIG, 
  GAME_RULES 
} from "../../../../domain/constants/SudokuConstants";
import { Difficulty } from "../../../../domain/types/Difficulty";

const EXPECTED_RULES = {
  GRID: {
    SIZE: 9,
    CELLS: 81
  },
  SCORING: {
    CORRECT: 5,
    ERROR: -1,
    MAX_HINTS: 10,
    TIME_BASE: 500
  },
  HINT_PENALTIES: {
    START: -3,
    STEP: -1
  },
  LEVEL_LIMITS: {
    [Difficulty.BEGINNER]: { MIN: 36, MAX: 40 },
    [Difficulty.INTERMEDIATE]: { MIN: 32, MAX: 36 },
    [Difficulty.HARD]: { MIN: 28, MAX: 32 },
    [Difficulty.EXPERT]: { MIN: 24, MAX: 28 }
  }
};

describe("SudokuConstants Validation", () => {
  
  describe("Grid Configurations", () => {
    it("should have correct total cells and grid size", () => {
      expect(GRID_CONFIG.SUDOKU_SIZE).toBe(EXPECTED_RULES.GRID.SIZE);
      expect(GRID_CONFIG.TOTAL_CELLS).toBe(EXPECTED_RULES.GRID.CELLS);
    });
  });

  describe("Difficulty Range Validation (Document Must-Have)", () => {
    it("should match Beginner cell visibility range", () => {
      const config = DIFFICULTY_CONFIG[Difficulty.BEGINNER];
      expect(config.MIN).toBe(EXPECTED_RULES.LEVEL_LIMITS[Difficulty.BEGINNER].MIN);
      expect(config.MAX).toBe(EXPECTED_RULES.LEVEL_LIMITS[Difficulty.BEGINNER].MAX);
    });

    it("should match Expert cell visibility range", () => {
      const config = DIFFICULTY_CONFIG[Difficulty.EXPERT];
      expect(config.MIN).toBe(EXPECTED_RULES.LEVEL_LIMITS[Difficulty.EXPERT].MIN);
      expect(config.MAX).toBe(EXPECTED_RULES.LEVEL_LIMITS[Difficulty.EXPERT].MAX);
    });
  });

  describe("Game Rules & Scoring Logic", () => {
    it("should verify correct point and error values", () => {
      expect(GAME_RULES.POINTS_CORRECT).toBe(EXPECTED_RULES.SCORING.CORRECT);
      expect(GAME_RULES.POINTS_ERROR).toBe(EXPECTED_RULES.SCORING.ERROR);
    });

    it("should verify hint penalty and limits", () => {
      expect(GAME_RULES.MAX_HINTS).toBe(EXPECTED_RULES.SCORING.MAX_HINTS);
      expect(GAME_RULES.INITIAL_HINT_PENALTY).toBe(EXPECTED_RULES.HINT_PENALTIES.START);
    });

    it("should have correct time constant for bonus calculation", () => {
      expect(GAME_RULES.TIME_CONSTANT).toBe(EXPECTED_RULES.SCORING.TIME_BASE);
    });
  });
});