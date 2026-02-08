import { GRID_CONFIG } from "../constants/SudokuConstants";

/**
 * Utility class providing validation logic for Sudoku moves.
 * Ensures that any number placement adheres to standard Sudoku rules.
 */
export class SudokuValidator {
  /**
   * Validates if a specific number can be placed at the given coordinates.
   * Checks for conflicts in the current row, column, and the corresponding sub-grid.
   * * @param grid - The current 2D representation of the Sudoku board
   * @param row - The row index (0-8)
   * @param col - The column index (0-8)
   * @param num - The number to validate (1-9)
   * @returns {boolean} True if the move is valid, false if it violates Sudoku rules
   */
  public static isValid(
    grid: number[][],
    row: number,
    col: number,
    num: number
  ): boolean {
    const size = GRID_CONFIG.SUDOKU_SIZE;
    const subSize = GRID_CONFIG.SUBGRID_SIZE;

    for (let i = 0; i < size; i++) {
      if (grid[row]?.[i] === num) return false;
      if (grid[i]?.[col] === num) return false;

      const startRow = Math.floor(row / subSize) * subSize;
      const startCol = Math.floor(col / subSize) * subSize;

      const targetRow = grid[startRow + Math.floor(i / subSize)];
      if (targetRow?.[startCol + (i % subSize)] === num) return false;
    }
    return true;
  }
}
