<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useGameStore } from "../../store/useGameStore";
import { useGameLogic } from "../../composables/useGameLogic";
import {
  Difficulty,
  type DifficultyType,
} from "../../../domain/types/Difficulty";
import GameHeader from "../molecules/GameHeader.vue";
import TheGameBoard from "../organisms/TheGameBoard.vue";
import LeadersBoard from "../organisms/LeadersBoard.vue";
import DigitButton from "../atoms/DigitButton.vue";
import WinModal from "../organisms/WinModal.vue";
import LanguageSwitcher from "../molecules/LanguageSwitcher.vue";
import ThemeSwitcher from "../atoms/ThemeSwitcher.vue";

const appVersion = __APP_VERSION__;

const gameStore = useGameStore();
const { requestHint } = useGameLogic();

const handleVisibilityChange = () => {
  if (document.hidden) {
    gameStore.togglePause(true);
  } else {
    // gameStore.togglePause(false);
  }
};

onMounted(() => {
  window.addEventListener("visibilitychange", handleVisibilityChange);
});

onUnmounted(() => {
  window.removeEventListener("visibilitychange", handleVisibilityChange);
});
</script>

<template>
  <main
    class="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8 flex flex-col items-center transition-colors duration-300"
  >
    <div class="w-full max-w-4xl flex justify-end gap-2 mb-2">
      <ThemeSwitcher />
      <LanguageSwitcher />
    </div>
    <div class="w-full max-w-4xl mb-8">
      <GameHeader @hint="requestHint" />
    </div>

    <div
      class="flex flex-col lg:flex-row gap-8 items-start justify-center w-full max-w-6xl"
    >
      <div class="flex flex-col gap-8 items-center w-full lg:w-auto">
        <TheGameBoard />

        <div class="flex flex-col items-center gap-4 w-full">
          <span
            class="text-xs font-black text-slate-400 tracking-widest uppercase"
          >
            {{ $t("game.availableDigits") }}
          </span>
          <div class="flex flex-wrap justify-center gap-2">
            <DigitButton v-for="n in 9" :key="n" :value="n" />
          </div>
        </div>
      </div>
      <div class="w-full max-w-[300px] mx-auto lg:mx-0">
        <LeadersBoard />
      </div>
    </div>

    <div class="flex flex-wrap justify-center gap-3 mt-12 pb-8">
      <button
        v-for="diff in Object.values(Difficulty)"
        :key="diff"
        @click="gameStore.createNewGame(diff as DifficultyType)"
        class="px-4 py-2 bg-slate-800 text-white rounded text-sm font-bold hover:bg-slate-700 transition-colors uppercase"
      >
        {{ $t("game.newGame", { level: $t(`levels.${diff.toLowerCase()}`) }) }}
      </button>
    </div>

    <footer class="mt-auto pt-12 pb-4">
      <p
        class="text-[10px] font-mono font-medium text-slate-400 dark:text-slate-600 tracking-[0.2em] uppercase select-none"
      >
        v{{ appVersion }}
      </p>
    </footer>

    <WinModal />
  </main>
</template>
