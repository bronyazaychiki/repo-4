import { BaseEntity } from "../../core/base/BaseEntity";
import type { IGameScore } from "../../core/entities/IGameScore";
import { GAME_RULES } from "../constants/SudokuConstants";

/**
 * Entity representing the scoring and statistical state of a Sudoku game session.
 * Tracks points, penalties, and time progression by implementing the IGameScore interface.
 */
export class SudokuScore extends BaseEntity implements IGameScore {
  /** * The current total points earned by the player.
   * Initialized based on global GAME_RULES.
   */
  points: number = GAME_RULES.INITIAL_SCORE;

  /** * The number of hints still available for the player to use in the current session.
   * Usage typically results in a point penalty.
   */
  hintsRemaining: number = GAME_RULES.MAX_HINTS;

  /** * Total number of incorrect moves made by the player.
   * Used for both scoring penalties and end-game statistics.
   */
  errorCount: number = GAME_RULES.INITIAL_ERRORS;

  /** * Cumulative time spent on the current puzzle in seconds.
   * Used to calculate the final speed bonus upon completion.
   */
  secondsElapsed: number = GAME_RULES.INITIAL_TIME;

  /**
   * Initializes a new SudokuScore instance with default values from GAME_RULES.
   * Inherits unique identification and timestamping from BaseEntity.
   */
  constructor() {
    super(); 
  }
}