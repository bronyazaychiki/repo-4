import { defineStore } from "pinia";
import { GAME_RULES } from "../../domain/constants/SudokuConstants";

/**
 * Store responsible for tracking the player's score, errors, hint usage,
 * and game duration.
 */
export const useScoreStore = defineStore("score", {
  state: () => ({
    currentPoints: GAME_RULES.INITIAL_SCORE as number,
    hintsUsed: 0,
    errors: GAME_RULES.INITIAL_ERRORS as number,
    elapsedSeconds: GAME_RULES.INITIAL_TIME as number,
    timerInterval: null as ReturnType<typeof setInterval> | null,
  }),
  actions: {
    /**
     * Starts the game timer. If an interval is already running,
     * it clears it first to prevent multiple timers.
     */
    startTimer() {
      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        this.elapsedSeconds++;
      }, 1000);
    },

    /**
     * Stops the game timer and clears the interval reference.
     */
    stopTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
    },

    /**
     * Resets all scoring metrics and the timer to their initial states.
     * Typically called when starting a new game.
     */
    resetScore() {
      this.currentPoints = GAME_RULES.INITIAL_SCORE;
      this.hintsUsed = 0;
      this.errors = GAME_RULES.INITIAL_ERRORS;
      this.elapsedSeconds = GAME_RULES.INITIAL_TIME;
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
    },

    /**
     * Updates the score when the player makes a correct move.
     * Points are added based on GAME_RULES.
     */
    handleCorrectMove() {
      this.currentPoints += GAME_RULES.POINTS_CORRECT;
    },

    /**
     * Penalizes the score and increments the error count when an incorrect move is made.
     */
    handleErrorMove() {
      this.currentPoints += GAME_RULES.POINTS_ERROR;
      this.errors++;
    },

    /**
     * Applies a progressive penalty to the current score for using a hint.
     * The penalty increases with each hint used.
     */
    applyHint() {
      if (this.hintsUsed >= GAME_RULES.MAX_HINTS) return;

      const penalty =
        Math.abs(GAME_RULES.INITIAL_HINT_PENALTY) +
        Math.abs(GAME_RULES.HINT_PENALTY_INCREMENT) * this.hintsUsed;
      this.currentPoints -= penalty;
      this.hintsUsed++;
    },

    /**
     * Calculates the final score by adding a time-based bonus.
     * Faster completion results in a higher bonus.
     */
    calculateFinalScore() {
      const timeBonus = Math.max(
        0,
        GAME_RULES.TIME_CONSTANT - this.elapsedSeconds
      );
      this.currentPoints += timeBonus;
    },
  },
});
