import { SudokuCell } from "../entities/SudokuCell";
import { GRID_CONFIG, DIFFICULTY_CONFIG } from "../constants/SudokuConstants";
import { SudokuValidator } from "../validator/SudokuValidator";
import type { DifficultyType } from "../types/Difficulty";
import type { ISudokuGenerator } from "../../core/services/ISudokuGenerator";
import type { ICell } from "../../core/entities/ICell";

/**
 * Service responsible for generating a unique and valid Sudoku puzzle.
 * Uses a backtracking algorithm to generate a full grid and applies a 
 * difficulty mask to hide numbers based on user selection.
 */
export class SudokuGenerator implements ISudokuGenerator {

  /**
   * Generates a new Sudoku game board.
   * @param difficulty - The level of difficulty (Beginner, Easy, Medium, Expert)
   * @returns An array of ICell objects representing the flat Sudoku grid
   */
  public generate(difficulty: DifficultyType): ICell[] {
    const solvedGrid = this.generateFullSolvedGrid();
    const visibleCount = this.calculateVisibleCount(difficulty);
    return this.applyDifficultyMask(solvedGrid, visibleCount);
  }

  /**
   * Creates a complete, valid Sudoku grid where all cells are filled.
   * @private
   * @returns {number[][]} A 9x9 2D array representing a solved Sudoku
   */
  private generateFullSolvedGrid(): number[][] {
    const grid: number[][] = Array.from(
      { length: GRID_CONFIG.SUDOKU_SIZE },
      () => Array(GRID_CONFIG.SUDOKU_SIZE).fill(0)
    );
    this.solve(grid);
    return grid;
  }

  /**
   * Recursive backtracking algorithm to solve or fill a Sudoku grid.
   * Uses random shuffling of numbers 1-9 to ensure unique board generation.
   * @param grid - The current 2D grid being filled
   * @returns {boolean} True if the grid is successfully filled
   */
  private solve(grid: number[][]): boolean {
    for (let row = 0; row < GRID_CONFIG.SUDOKU_SIZE; row++) {
      for (let col = 0; col < GRID_CONFIG.SUDOKU_SIZE; col++) {
        if (grid[row]?.[col] === 0) {
          const nums = this.shuffle(
            Array.from({ length: GRID_CONFIG.SUDOKU_SIZE }, (_, i) => i + 1)
          );
          for (const num of nums) {
            if (SudokuValidator.isValid(grid, row, col, num)) {
              const targetRow = grid[row];
              if (targetRow) {
                targetRow[col] = num;
                if (this.solve(grid)) return true;
                targetRow[col] = 0;
              }
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  /**
   * Determines how many numbers will be visible at the start of the game.
   * @param difficulty - The chosen difficulty level
   * @returns {number} The count of pre-filled cells
   */
  private calculateVisibleCount(difficulty: DifficultyType): number {
    const config = DIFFICULTY_CONFIG[difficulty];
    if (!config) {
      console.error(`Config for ${difficulty} not found!`);
      return DIFFICULTY_CONFIG.BEGINNER.MIN;
    }

    return (
      Math.floor(Math.random() * (config.MAX - config.MIN + 1)) + config.MIN
    );
  }

  /**
   * Converts the solved 2D grid into a flat array of ICell objects and hides values.
   * @param solvedGrid - The fully solved 2D number grid
   * @param visibleCount - How many cells should remain visible
   * @returns {ICell[]} The processed flat cell array for the UI
   */
  private applyDifficultyMask(
    solvedGrid: number[][],
    visibleCount: number
  ): ICell[] {
    const totalCells = GRID_CONFIG.TOTAL_CELLS;
    const indices = this.shuffle(
      Array.from({ length: totalCells }, (_, i) => i)
    );

    const visibleIndices = new Set(indices.slice(0, visibleCount));

    const flatCells: ICell[] = [];
    for (let i = 0; i < totalCells; i++) {
      const row = Math.floor(i / GRID_CONFIG.SUDOKU_SIZE);
      const col = i % GRID_CONFIG.SUDOKU_SIZE;
      const actualValue = solvedGrid[row]?.[col] ?? 0;

      const isFixed = visibleIndices.has(i);
      const subGridIndex =
        Math.floor(row / GRID_CONFIG.SUBGRID_SIZE) * GRID_CONFIG.SUBGRID_SIZE +
        Math.floor(col / GRID_CONFIG.SUBGRID_SIZE);

      flatCells.push(new SudokuCell(actualValue, isFixed, subGridIndex));
    }
    return flatCells;
  }

  /**
   * Shuffles an array in place using a random sort.
   * Used to provide variety in puzzle generation.
   * @param array - The array to be shuffled
   * @returns A new shuffled array
   */
  private shuffle<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
  }
}
