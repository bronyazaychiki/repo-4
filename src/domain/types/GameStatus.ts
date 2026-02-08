/**
 * Represents the current state of a game session.
 * Used to control UI visibility, timer state, and user interactions.
 */
export const GameStatus = Object.freeze({
  /** Idle state: Initial state before a game has started */
  IDLE: "IDLE",
  /** Playing state: Active game session with timer running */
  PLAYING: "PLAYING",
  /** Paused state: Game is interrupted, timer and interactions are suspended */
  PAUSED: "PAUSED",
  /** Won state: Puzzle is successfully completed and the game is over */
  WON: "WON",
} as const);

/**
 * Type representing the keys of the GameStatus object.
 * Used for state management and reactive UI updates.
 */
export type GameStatusType = keyof typeof GameStatus;