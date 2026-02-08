import {
  GAME_RULES,
  GRID_CONFIG,
} from "../../domain/constants/SudokuConstants";
import { GameStatus } from "../../domain/types/GameStatus";
import { useGameStore } from "../store/useGameStore";
import { useScoreStore } from "../store/useScoreStore";
import { computed } from "vue";

export function useGameLogic() {
  const gameStore = useGameStore();
  const scoreStore = useScoreStore();

  const handleCellInput = (index: number, value: number | null) => {
    const cell = gameStore.grid[index];

    if (!cell || cell.isFixed || gameStore.status !== GameStatus.PLAYING)
      return;

    if (cell.value === cell.actualValue && !cell.isInvalid && !cell.isDraft)
      return;

    if (gameStore.isDraftMode) {
      if (value === null) {
        if (cell.value !== null) {
          gameStore.saveStep(index);
        }
        cell.value = null;
        cell.isDraft = false;
        cell.isInvalid = false;
      } else {
        cell.value = value;
        cell.isDraft = true;
        cell.isInvalid = false;
      }
      return;
    }

    if (cell.value === null && value === null) return;

    if (cell.value === value && cell.isInvalid) return;

    if (value === null) {
      gameStore.saveStep(index);
      cell.value = null;
      cell.isInvalid = false;
      cell.isDraft = false;
      return;
    }

    gameStore.saveStep(index);

    const isCorrect = cell.actualValue === value;
    const isAlreadyCompleted = completedDigits.value.includes(value);

    if (isCorrect && isAlreadyCompleted && cell.value === cell.actualValue) {
      return;
    }

    cell.value = value;

    if (isCorrect) {
      cell.isInvalid = false;
      cell.isDraft = false;

      if (!gameStore.scoredCellIndices.includes(index)) {
        scoreStore.handleCorrectMove();
        gameStore.scoredCellIndices.push(index);
      }
    } else {
      cell.isInvalid = true;
      cell.isDraft = false;
      scoreStore.handleErrorMove();
    }

    gameStore.checkGameEnd();
  };

  const requestHint = () => {
    if (gameStore.isDraftMode) {
      gameStore.toggleDraftMode();
      gameStore.redoStack = [];
    }

    if (
      scoreStore.hintsUsed < GAME_RULES.MAX_HINTS &&
      gameStore.status === GameStatus.PLAYING
    ) {
      const emptyCells = gameStore.grid
        .map((cell, index) => ({ cell, index }))
        .filter((item) => !item.cell.value || item.cell.isInvalid);

      if (emptyCells.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyCells.length);
        const target = emptyCells[randomIndex];
        gameStore.redoStack = [];
        target!.cell.value = target!.cell.actualValue;
        target!.cell.isInvalid = false;
        target!.cell.isDraft = false;
        target!.cell.isFixed = true;
        target!.cell.isHint = true;

        scoreStore.applyHint();
        gameStore.checkGameEnd();
      }
    }
  };

  const completedDigits = computed(() => {
    const counts = new Array(10).fill(0);
    gameStore.grid.forEach((cell) => {
      if (cell.value === cell.actualValue && !cell.isInvalid) {
        counts[cell.actualValue]++;
      }
    });
    return counts
      .map((count, digit) => (count === GRID_CONFIG.SUDOKU_SIZE ? digit : null))
      .filter((d) => d !== null) as number[];
  });

  return {
    grid: computed(() => gameStore.grid),
    points: computed(() => scoreStore.currentPoints),
    hintsUsed: computed(() => scoreStore.hintsUsed),
    status: computed(() => gameStore.status),
    completedDigits,
    handleCellInput,
    requestHint,
  };
}
