import { defineStore } from "pinia";
import type { ICell } from "../../core/entities/ICell";
import { SudokuGenerator } from "../../domain/services/SudokuGenerator";
import { Difficulty, type DifficultyType } from "../../domain/types/Difficulty";
import { useScoreStore } from "./useScoreStore";
import { GameStatus, type GameStatusType } from "../../domain/types/GameStatus";
import type { IMemento } from "@/core/entities/IMemento";
import { SudokuService } from "@/application/services/SudokuService";

const sudokuService = new SudokuService(new SudokuGenerator());

/**
 * Main game store responsible for managing the Sudoku grid state,
 * game status, and history (undo/redo) operations.
 */
export const useGameStore = defineStore("game", {
  state: () => ({
    grid: [] as ICell[],
    status: GameStatus.IDLE as GameStatusType,
    selectedDifficulty: Difficulty.BEGINNER as DifficultyType,
    undoStack: [] as IMemento[],
    redoStack: [] as IMemento[],
    isDraftMode: false,
    scoredCellIndices: [] as number[],
  }),
  actions: {
    /**
     * Initializes a new game with the specified difficulty.
     * Resets score, timer, and history stacks.
     * @param difficulty - The difficulty level (Beginner, Easy, Medium, Expert)
     */
    createNewGame(difficulty: DifficultyType) {
      this.grid = sudokuService.startNewGame(difficulty);
      this.selectedDifficulty = difficulty;
      this.status = GameStatus.PLAYING;

      this.undoStack = [];
      this.redoStack = [];
      this.scoredCellIndices = [];

      const scoreStore = useScoreStore();
      scoreStore.resetScore();
      scoreStore.startTimer();
    },

    /**
     * Toggles the game between PAUSED and PLAYING states.
     * Often used when the tab loses focus or manually by the user.
     * @param forcePause - Optional boolean to force a specific state
     */
    togglePause(forcePause?: boolean) {
      if (this.status === GameStatus.WON || this.status === GameStatus.IDLE)
        return;

      const scoreStore = useScoreStore();

      const shouldPause =
        typeof forcePause === "boolean"
          ? forcePause
          : this.status !== GameStatus.PAUSED;

      if (shouldPause) {
        this.status = GameStatus.PAUSED;
        scoreStore.stopTimer();
      } else {
        this.status = GameStatus.PLAYING;
        scoreStore.startTimer();
      }
    },

    /**
     * Captures the current state of a cell before a change is made.
     * This allows for the undo/redo functionality.
     * @param index - Index of the cell in the grid array
     */
    saveStep(index: number) {
      const cell = this.grid[index];
      if (!cell || cell.isDraft) return;

      const lastStep = this.undoStack[this.undoStack.length - 1];
      if (
        lastStep &&
        lastStep.index === index &&
        lastStep.oldValue === cell.value &&
        lastStep.oldInvalid === cell.isInvalid &&
        lastStep.oldDraft === cell.isDraft
      ) {
        return;
      }

      this.undoStack.push({
        index,
        oldValue: cell!.value,
        oldInvalid: cell!.isInvalid,
        oldDraft: cell!.isDraft,
      });
      this.redoStack = [];
    },

    /**
     * Switches Draft (Notes) mode on or off.
     * If turned off, all temporary draft values are cleared.
     */
    toggleDraftMode() {
      this.isDraftMode = !this.isDraftMode;
      if (!this.isDraftMode) {
        this.clearAllDrafts();
      }
    },

    /**
     * Clears all cells marked as drafts.
     * Only affects cells that are not 'fixed' (pre-filled by the game).
     */
    clearAllDrafts() {
      this.grid.forEach((cell) => {
        if (!cell.isFixed && cell.isDraft) {
          cell.value = null;
          cell.isDraft = false;
          cell.isInvalid = false;
        }
      });
    },

    /**
     * Reverts the last move made by the user using the memento pattern.
     */
    undo() {
      const memento = this.undoStack.pop();
      if (!memento) return;

      const cell = this.grid[memento.index];
      if (!cell) return;

      this.redoStack.push({
        index: memento.index,
        oldValue: cell!.value,
        oldInvalid: cell!.isInvalid,
        oldDraft: cell!.isDraft,
      });

      cell!.value = memento.oldValue;
      cell!.isInvalid = memento.oldInvalid;
      cell!.isDraft = memento.oldDraft;
    },

    /**
     * Re-applies a move that was previously reverted by an undo operation.
     */
    redo() {
      const memento = this.redoStack.pop();
      if (!memento) return;

      const cell = this.grid[memento.index];
      if (!cell) return;

      this.undoStack.push({
        index: memento.index,
        oldValue: cell!.value,
        oldInvalid: cell!.isInvalid,
        oldDraft: cell!.isDraft,
      });

      cell!.value = memento.oldValue;
      cell!.isInvalid = memento.oldInvalid;
      cell!.isDraft = memento.oldDraft;
    },

    /**
     * Checks all cells in the grid to determine if the puzzle is completed correctly.
     * Triggers the WON state and stops the timer if successful.
     */
    checkGameEnd() {
      const isWon = this.grid.every((cell) => cell.value === cell.actualValue);

      if (isWon && this.status === GameStatus.PLAYING) {
        this.status = GameStatus.WON;
        this.undoStack = [];
        this.redoStack = [];
        const scoreStore = useScoreStore();
        scoreStore.stopTimer();
        scoreStore.calculateFinalScore();
      }
    },
  },
});
