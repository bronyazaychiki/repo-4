<script setup lang="ts">
import { GameStatus } from "../../../domain/types/GameStatus";
import { useGameStore } from "../../store/useGameStore";
import SudokuCell from "../atoms/SudokuCell.vue";
import SudokuSubGrid from "../molecules/SudokuSubGrid.vue";

const gameStore = useGameStore();

const getSubGridIndices = (subGridIdx: number) => {
  const indices: number[] = [];
  const startRow = Math.floor((subGridIdx - 1) / 3) * 3;
  const startCol = ((subGridIdx - 1) % 3) * 3;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      indices.push((startRow + r) * 9 + (startCol + c));
    }
  }
  return indices;
};

const isSubGridComplete = (subGridIdx: number) => {
  const indices = getSubGridIndices(subGridIdx);
  if (gameStore.grid.length === 0) return false;
  return indices.every((idx) => {
    const cell = gameStore.grid[idx];
    return cell && cell.value === cell.actualValue;
  });
};
</script>

<template>
  <div class="relative w-full max-w-[450px] md:max-w-[500px] mx-auto group">
    <div class="flex justify-between items-center w-full px-1 mb-2">
      <div>
        <button
          v-if="gameStore.status === GameStatus.PLAYING"
          @click="gameStore.toggleDraftMode"
          class="flex items-center gap-2 px-4 py-1.5 border-2 rounded-xl shadow-sm transition-all active:scale-95"
          :class="
            gameStore.isDraftMode
              ? 'bg-orange-500 border-orange-600 text-white'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-orange-400'
          "
        >
          <span class="text-sm">{{ gameStore.isDraftMode ? "✍️" : "✏️" }}</span>
          <span class="text-[11px] font-black uppercase tracking-wider">{{
            gameStore.isDraftMode ? $t("game.draftOn") : $t("game.draft")
          }}</span>
        </button>
      </div>

      <div class="flex gap-1">
        <button
          @click="gameStore.undo"
          :disabled="gameStore.undoStack.length === 0 || gameStore.isDraftMode"
          class="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl px-3 py-1.5 disabled:opacity-30 transition-all shadow-sm"
        >
          <span class="text-[11px] font-black uppercase tracking-wider"
            >↩️ {{ $t("game.undo") }}</span
          >
        </button>

        <button
          @click="gameStore.redo"
          :disabled="gameStore.redoStack.length === 0 || gameStore.isDraftMode"
          class="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl px-3 py-1.5 disabled:opacity-30 transition-all shadow-sm"
        >
          <span class="text-[11px] font-black uppercase tracking-wider"
            >{{ $t("game.redo") }} ↪️</span
          >
        </button>
      </div>
    </div>
    <div
      class="sudoku-grid-layout bg-slate-400 dark:bg-slate-700 gap-1 border-4 border-slate-400 dark:border-slate-700 shadow-2xl rounded-sm overflow-hidden"
      :class="{
        'blur-md grayscale scale-95 opacity-50':
          gameStore.status !== GameStatus.PLAYING,
      }"
    >
      <SudokuSubGrid
        v-for="i in 9"
        :key="i"
        :is-completed="isSubGridComplete(i)"
        class="bg-white dark:bg-slate-900"
      >
        <SudokuCell
          v-for="cellIdx in getSubGridIndices(i)"
          :key="cellIdx"
          :index="cellIdx"
        />
      </SudokuSubGrid>
    </div>

    <Transition name="fade">
      <div
        v-if="gameStore.status === GameStatus.IDLE"
        class="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/20 dark:bg-slate-950/40 backdrop-blur-[2px] rounded-lg"
      >
        <div
          class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 text-center"
        >
          <div class="text-5xl mb-4">🧩</div>
          <h2 class="text-2xl font-black text-slate-800 dark:text-slate-100">
            {{ $t("game.readyToPlay") }}
          </h2>
          <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">
            {{ $t("game.selectDifficulty") }}
          </p>
        </div>
      </div>

      <div
        v-else-if="gameStore.status === GameStatus.PAUSED"
        class="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-lg"
      >
        <div
          class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-2xl text-center transform scale-110"
        >
          <div class="text-5xl mb-4">⏸️</div>
          <h2 class="text-2xl font-black text-slate-800 dark:text-slate-100">
            {{ $t("game.paused") }}
          </h2>
          <button
            @click="gameStore.togglePause(false)"
            class="w-full py-3 bg-blue-600 text-white font-bold rounded-xl"
          >
            {{ $t("game.resume") }}
          </button>
        </div>
      </div>

      <div
        v-else-if="gameStore.status === GameStatus.WON"
        class="absolute inset-0 z-50 flex flex-col items-center justify-center bg-emerald-500/20 dark:bg-emerald-500/10 backdrop-blur-md rounded-lg text-center"
      >
        <div
          class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-2xl border-2 border-emerald-500 animate-tada"
        >
          <div class="text-6xl mb-4">🏆</div>
          <h2
            class="text-3xl font-black text-slate-800 dark:text-slate-100 mb-1"
          >
            {{ $t("game.victory") }}
          </h2>
          <p class="text-slate-500 dark:text-slate-400 mb-6">
            {{ $t("game.masteredPuzzle") }}
          </p>
          <p class="text-xs text-slate-400 dark:text-slate-500 italic">
            {{ $t("game.tryHarder") }}
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.sudoku-grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  aspect-ratio: 1 / 1;
}
</style>
