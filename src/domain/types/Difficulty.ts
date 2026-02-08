/**
 * Represents the available difficulty levels for a Sudoku game.
 * Each level determines the number of pre-filled cells and the complexity of the puzzle.
 */
export const Difficulty = Object.freeze({
  /** Beginner level: Maximum pre-filled cells for new players */
  BEGINNER: 'BEGINNER',
  /** Intermediate level: Standard puzzle complexity */
  INTERMEDIATE: 'INTERMEDIATE',
  /** Hard level: Fewer pre-filled cells, requiring advanced logic */
  HARD: 'HARD',
  /** Expert level: Minimum pre-filled cells for professional players */
  EXPERT: 'EXPERT'
} as const);

/**
 * Type representing the keys of the Difficulty object.
 * Used to ensure type safety when passing difficulty settings.
 */
export type DifficultyType = keyof typeof Difficulty;