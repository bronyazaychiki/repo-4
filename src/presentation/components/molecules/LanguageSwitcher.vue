<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { locale } = useI18n();

const toggleLanguage = () => {
  locale.value = locale.value === "en" ? "tr" : "en";
  localStorage.setItem("sudoku-lang", locale.value);
};
</script>

<template>
  <button
    @click="toggleLanguage"
    class="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95 group"
  >
    <span class="text-xl leading-none">
      {{ locale === "en" ? "🇺🇸" : "🇹🇷" }}
    </span>
    <span
      class="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
    >
      {{ locale === "en" ? "EN" : "TR" }}
    </span>
  </button>
</template>
