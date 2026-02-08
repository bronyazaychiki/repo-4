<script setup lang="ts">
import { useThemeStore } from "../../store/useThemeStore";
const themeStore = useThemeStore();
</script>

<template>
  <button
    @click="themeStore.toggleTheme"
    type="button"
    class="flex items-center justify-center w-10 h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95 group"
  >
    <span class="text-xl leading-none">
      {{ themeStore.isDark ? "🌙" : "☀️" }}
    </span>
  </button>
</template>
