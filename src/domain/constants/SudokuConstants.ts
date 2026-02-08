import { Difficulty } from "../types/Difficulty";

/**
 * Sudoku Grid Config
 */
export const GRID_CONFIG = {
  SUDOKU_SIZE: 9,
  SUBGRID_SIZE: 3,
  TOTAL_CELLS: 81,
} as const;

/**
 * Difficulty Range Config
 */
export const DIFFICULTY_CONFIG = {
  [Difficulty.BEGINNER]: { MIN: 36, MAX: 40 },
  [Difficulty.INTERMEDIATE]: { MIN: 32, MAX: 36 },
  [Difficulty.HARD]: { MIN: 28, MAX: 32 },
  [Difficulty.EXPERT]: { MIN: 24, MAX: 28 },
} as const;

/**
 * Game Rules and Scoring
 */
export const GAME_RULES = {
  MAX_HINTS: 10,
  POINTS_CORRECT: 5,
  POINTS_ERROR: -1,
  INITIAL_HINT_PENALTY: -3,
  HINT_PENALTY_INCREMENT: -1,
  TIME_CONSTANT: 500,
  INITIAL_SCORE: 0,
  INITIAL_ERRORS: 0,
  INITIAL_TIME: 0,
} as const;

/**
 * Leaderboard Configuration
 */
export const LEADERBOARD_CONFIG = {
  MAX_RECORDS_PER_LEVEL: 3,
} as const;
