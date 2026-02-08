<script setup lang="ts">
import { ref, watch } from "vue";
import { useGameStore } from "../../store/useGameStore";
import { useScoreStore } from "../../store/useScoreStore";
import { useLeaderboardStore } from "../../store/useLeaderboardStore";
import { GameStatus } from "../../../domain/types/GameStatus";
import i18n from "../../language/i18n";

const gameStore = useGameStore();
const scoreStore = useScoreStore();
const leaderboardStore = useLeaderboardStore();

const playerName = ref("");
const showModal = ref(false);

watch(
  () => gameStore.status,
  (newStatus) => {
    if (newStatus === GameStatus.WON) {
      showModal.value = true;
    } else {
      showModal.value = false;
    }
  }
);

const handleSubmit = () => {
  const name = playerName.value.trim() || i18n.global.t("game.anonymous");
  leaderboardStore.saveRecord(
    name,
    scoreStore.currentPoints,
    gameStore.selectedDifficulty
  );

  showModal.value = false;
  playerName.value = "";
};
</script>

<template>
  <Transition name="bounce">
    <div
      v-if="showModal"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md"
    >
      <div
        class="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center border-4 border-emerald-500 transition-colors"
      >
        <div class="text-7xl mb-4 animate-bounce">🏆</div>
        <h2 class="text-3xl font-black text-slate-800 dark:text-slate-100 mb-2">
          {{ $t("game.victory") }}
        </h2>
        <p class="text-slate-500 dark:text-slate-400 mb-6">
          {{ $t("game.finalScore") }}:
          <span class="text-emerald-600 dark:text-emerald-400 font-bold">
            {{ scoreStore.currentPoints }}
          </span>
        </p>

        <div class="space-y-4">
          <input
            v-model="playerName"
            type="text"
            :placeholder="$t('game.enterName')"
            class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:border-emerald-500 outline-none transition-all text-center font-bold"
            @keyup.enter="handleSubmit"
          />
          <button
            @click="handleSubmit"
            class="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl shadow-lg shadow-emerald-200 dark:shadow-none transition-all active:scale-95"
          >
            {{ $t("game.saveRecords") }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
