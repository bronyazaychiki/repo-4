<script setup lang="ts">
import { computed } from "vue";
import { useGameStore } from "../../store/useGameStore";

const props = defineProps<{
  value: number;
}>();

const emit = defineEmits<{
  (e: "select", value: number): void;
}>();

const gameStore = useGameStore();

const isCompleted = computed(() => {
  const count = gameStore.grid.filter(
    (cell) => cell.value === props.value && !cell.isInvalid
  ).length;
  return count === 9;
});
</script>

<template>
  <button
    :disabled="isCompleted"
     @click="emit('select', value)"
    class="w-12 h-12 rounded-lg border-2 font-bold transition-all transform active:scale-95"
    :class="
      isCompleted
        ? 'bg-gray-200 dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-gray-400'
        : 'bg-white dark:bg-slate-900 border-blue-500 text-blue-500 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
    "
  >
    {{ value }}
  </button>
</template>
