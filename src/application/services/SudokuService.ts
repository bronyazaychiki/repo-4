import type { ICell } from "@/core/entities/ICell";
import type { ISudokuGenerator } from "@/core/services/ISudokuGenerator";
import type { ISudokuService } from "@/core/services/ISudokuService";
import type { DifficultyType } from "@/domain/types/Difficulty";
import { GAME_RULES } from "@/domain/constants/SudokuConstants";
import i18n from "@/presentation/language/i18n";

/**
 * Service that orchestrates high-level game logic.
 * Acts as an intermediary between the UI layer and the core domain services.
 */
export class SudokuService implements ISudokuService {
  /**
   * Creates an instance of SudokuService.
   * @param generator - The Sudoku generation engine (Injected via DI)
   */
  constructor(private generator: ISudokuGenerator) {}

  /**
   * Initiates a new game session by generating a grid for the given difficulty.
   * @param difficulty - The difficulty level for the new game
   * @throws {Error} If the grid generation fails or returns empty
   * @returns {ICell[]} A fresh array of Sudoku cells
   */
  public startNewGame(difficulty: DifficultyType): ICell[] {
    const grid = this.generator.generate(difficulty);
    
    if (!grid || grid.length === 0) {
      throw new Error(i18n.global.t("errors.boardGenerationFailed"));
    }
    
    return grid;
  }

  /**
   * Checks if a user's input matches the correct value for a specific cell.
   * @param cell - The target cell being interacted with
   * @param input - The number entered by the player
   * @returns {boolean} True if the input is correct, false otherwise
   */
  public validateMove(cell: ICell, input: number): boolean {
    return cell.actualValue === input;
  }

  /**
   * Calculates the time-based bonus points awarded at the end of the game.
   * @param secondsElapsed - Total duration of the game session in seconds
   * @returns {number} The calculated bonus score (minimum 0)
   */
  public getFinalBonus(secondsElapsed: number): number {
    return Math.max(0, GAME_RULES.TIME_CONSTANT - secondsElapsed);
  }
}