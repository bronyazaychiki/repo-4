<script setup lang="ts">
import { Difficulty } from "../../../domain/types/Difficulty";
import { useLeaderboardStore } from "../../store/useLeaderboardStore";

const leaderboardStore = useLeaderboardStore();
</script>

<template>
  <div
    class="min-w-[250px] bg-slate-900 dark:bg-slate-950 p-5 rounded-xl border border-slate-800 shadow-xl transition-all duration-300"
  >
    <div
      class="flex justify-between items-center border-b border-slate-700 pb-3 mb-4"
    >
      <h3 class="m-0 text-white font-bold text-base flex items-center gap-2">
        🏆 {{ $t("leaderboard.title") }}
      </h3>
    </div>

    <div v-if="leaderboardStore.isSyncing" class="flex justify-center py-8">
      <div class="w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <div v-else>
      <div
        v-for="level in Object.values(Difficulty)"
        :key="level"
        class="mb-5"
      >
        <h4
          class="text-slate-500 text-[10px] uppercase font-black tracking-widest mb-2"
        >
          {{ $t(`levels.${level.toLowerCase()}`) }}
        </h4>
        <ul class="list-none p-0 m-0">
          <li
            v-for="(entry, index) in leaderboardStore.getLeadersByLevel(level)"
            :key="index"
            class="flex justify-between text-sm mt-1.5"
          >
            <span class="text-slate-300">
              {{ Number(index) + 1 }}. <b class="text-white">{{ entry.name }}</b>
            </span>
            <span class="text-yellow-500 font-mono font-bold">{{ entry.score }}</span>
          </li>
          <li
            v-if="leaderboardStore.getLeadersByLevel(level).length === 0"
            class="text-slate-600 text-xs italic mt-1"
          >
            {{ $t("leaderboard.noRecords") }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
