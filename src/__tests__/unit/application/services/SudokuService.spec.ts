import { describe, it, expect, beforeEach, vi } from "vitest";
import { SudokuService } from "../../../../application/services/SudokuService";
import { Difficulty } from "../../../../domain/types/Difficulty";
import { GAME_RULES } from "../../../../domain/constants/SudokuConstants";
import i18n from "@/presentation/language/i18n";

describe("SudokuService Logic Tests", () => {
  let sudokuService: SudokuService;
  let mockGenerator: any;

  beforeEach(() => {
    mockGenerator = {
      generate: vi.fn().mockReturnValue(new Array(81).fill({})),
    };
    sudokuService = new SudokuService(mockGenerator);
  });

  describe("startNewGame", () => {
    it("should generate a new grid for a given difficulty", () => {
      const grid = sudokuService.startNewGame(Difficulty.BEGINNER);

      expect(mockGenerator.generate).toHaveBeenCalledWith(Difficulty.BEGINNER);
      expect(grid).toHaveLength(81);
    });

    it("should throw an error if generator returns empty grid", () => {
      mockGenerator.generate.mockReturnValue([]);

      const expectedErrorMessage = i18n.global.t(
        "errors.boardGenerationFailed"
      );

      expect(() => {
        sudokuService.startNewGame(Difficulty.BEGINNER);
      }).toThrow(expectedErrorMessage);
    });
  });

  describe("validateMove", () => {
    it("should return true for correct value", () => {
      const mockCell = { actualValue: 5 } as any;
      expect(sudokuService.validateMove(mockCell, 5)).toBe(true);
    });

    it("should return false for incorrect value", () => {
      const mockCell = { actualValue: 5 } as any;
      expect(sudokuService.validateMove(mockCell, 3)).toBe(false);
    });
  });

  describe("getFinalBonus (Time Bonus Logic)", () => {
    it("should calculate bonus correctly for normal time", () => {
      const seconds = 120;
      const expectedBonus = GAME_RULES.TIME_CONSTANT - seconds;

      const bonus = sudokuService.getFinalBonus(seconds);
      expect(bonus).toBe(expectedBonus);
    });

    it("should return 0 if time exceeds TIME_CONSTANT", () => {
      const longTime = GAME_RULES.TIME_CONSTANT + 100;

      const bonus = sudokuService.getFinalBonus(longTime);
      expect(bonus).toBe(0);
    });
  });
});
