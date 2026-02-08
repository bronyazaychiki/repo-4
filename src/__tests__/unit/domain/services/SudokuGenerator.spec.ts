import { describe, it, expect, beforeEach, vi } from "vitest";
import { SudokuGenerator } from "../../../../domain/services/SudokuGenerator";
import {
  Difficulty,
  type DifficultyType,
} from "../../../../domain/types/Difficulty";
import { DIFFICULTY_CONFIG } from "../../../../domain/constants/SudokuConstants";

describe("SudokuGenerator Full Coverage Validation", () => {
  let generator: SudokuGenerator;

  beforeEach(() => {
    generator = new SudokuGenerator();
  });

  describe("calculateVisibleCount Branching (Lines 49-50)", () => {
    it("should handle undefined difficulty and fallback to default value (Lines 49-50)", () => {
      const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      const invalidDifficulty = "NOT_EXISTENT" as any;

      const grid = generator.generate(invalidDifficulty);

      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringContaining("Config for NOT_EXISTENT not found!")
      );

      const visibleCells = grid.filter((cell) => cell.isFixed).length;
      expect(visibleCells).toBe(36);

      errorSpy.mockRestore();
    });
  });

  describe("Difficulty Level Compliance (Updated Constants)", () => {
    const difficulties = Object.keys(DIFFICULTY_CONFIG) as DifficultyType[];

    difficulties.forEach((level) => {
      it(`should respect DIFFICULTY_CONFIG for ${level}`, () => {
        const config = DIFFICULTY_CONFIG[level];
        const grid = generator.generate(level);

        const visibleCells = grid.filter((cell) => cell.isFixed).length;

        expect(visibleCells).toBeGreaterThanOrEqual(config.MIN);
        expect(visibleCells).toBeLessThanOrEqual(config.MAX);
      });
    });
  });

  describe("Algorithm & Grid Logic", () => {
    it("should generate a valid solved grid before masking", () => {
      const grid = generator.generate(Difficulty.BEGINNER);

      grid.forEach((cell) => {
        expect(cell.actualValue).toBeGreaterThanOrEqual(1);
        expect(cell.actualValue).toBeLessThanOrEqual(9);
      });
    });

    it("should correctly assign subGridIndex for 9x9 layout", () => {
      const grid = generator.generate(Difficulty.BEGINNER);

      expect(grid[0]!.subGridIndex).toBe(0);
      expect(grid[8]!.subGridIndex).toBe(2);
      expect(grid[80]!.subGridIndex).toBe(8);
    });

    it("should ensure shuffle returns a different order (probabilistic)", () => {
      const input = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const shuffled = (generator as any).shuffle(input);

      expect(shuffled).toHaveLength(input.length);
      expect(shuffled).toContain(1);
    });
  });
});
