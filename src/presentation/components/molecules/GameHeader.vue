<script setup lang="ts">
import { computed } from "vue";
import { useScoreStore } from "../../store/useScoreStore";
import { useGameStore } from "../../store/useGameStore";
import { GAME_RULES } from "../../../domain/constants/SudokuConstants";

const scoreStore = useScoreStore();
const gameStore = useGameStore();

const formattedTime = computed(() => {
  const mins = Math.floor(scoreStore.elapsedSeconds / 60);
  const secs = scoreStore.elapsedSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
});
</script>

<template>
  <div
    class="flex justify-between items-center w-full bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border dark:border-slate-800"
  >
    <div class="text-left">
      <span class="text-xs text-gray-500 font-bold uppercase">
        {{ $t("levels.title") }}:
        {{ $t(`levels.${gameStore.selectedDifficulty.toLowerCase()}`) }}
      </span>
      <h2 class="text-2xl font-black text-slate-800 dark:text-slate-100">
        {{ $t("game.score") }}: {{ scoreStore.currentPoints }}
      </h2>
    </div>

    <div class="flex flex-col items-center">
      <span class="text-3xl font-mono font-medium dark:text-slate-100">{{
        formattedTime
      }}</span>
    </div>

    <button
      @click="$emit('hint')"
      :disabled="scoreStore.hintsUsed >= GAME_RULES.MAX_HINTS"
      class="flex flex-col items-center group disabled:opacity-50 transition-all active:scale-95"
    >
      <div
        class="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center group-hover:bg-yellow-200 dark:group-hover:bg-yellow-800/40 transition-colors"
      >
        <span class="text-xl drop-shadow-sm">💡</span>
      </div>

      <span
        class="text-[10px] font-bold mt-1 text-slate-600 dark:text-slate-400"
      >
        {{ $t("game.hint") }} ({{
          GAME_RULES.MAX_HINTS - scoreStore.hintsUsed
        }})
      </span>
    </button>
  </div>
</template>
