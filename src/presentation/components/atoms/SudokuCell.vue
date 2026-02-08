<script setup lang="ts">
import { computed, watch } from "vue";
import { vNumbersOnly } from "../../directives/vNumbersOnly";
import { useGameLogic } from "../../composables/useGameLogic";
import type { ICell } from "../../../core/entities/ICell";
import { useThrottle } from "../../composables/useThrottle";
import { useGameStore } from "@/presentation/store/useGameStore";

const store = useGameStore();

const props = defineProps<{
  index: number;
}>();

const { grid, handleCellInput } = useGameLogic();

const cell = computed<ICell | undefined>(() => grid.value[props.index]);

watch(cell, (newCell) => {
  
});

const throttledInput = useThrottle((index: number, val: number) => {
  handleCellInput(index, val);
}, 200);

const onInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const rawValue = target.value;

  if (rawValue === "") {
    handleCellInput(props.index, null);
    return;
  }
  const lastChar = rawValue.slice(-1);
  const val = parseInt(lastChar);

  if (!isNaN(val) && val >= 1 && val <= 9) {
    throttledInput(props.index, val);
  } else {
    target.value = cell.value?.value?.toString() || "";
  }
};
</script>

<template>
  <div
    v-if="cell"
    class="relative w-full aspect-square flex items-center justify-center border-[0.5px] border-slate-200"
  >
    <input
      v-if="!cell.isFixed"
      v-numbers-only
      type="text"
      inputmode="numeric"
      maxlength="1"
      class="w-full h-full text-center text-2xl font-semibold focus:bg-blue-50 dark:focus:bg-blue-900/30 focus:outline-none transition-colors dark:bg-slate-900 dark:text-blue-400"
      :class="{
        'text-red-600 bg-red-100 dark:bg-red-900/40 dark:text-red-400 animate-pulse':
          cell.isInvalid,
        'text-blue-600': !cell.isInvalid && !cell.isDraft,
        'text-gray-400 italic font-medium dark:text-slate-500': cell.isDraft,
      }"
      :readonly="cell.value !== null && !cell.isInvalid && !cell.isDraft"
      :value="cell.value || ''"
      @input="onInput"
    />
    <div
      v-else
      class="w-full h-full flex items-center justify-center font-bold text-2xl select-none"
      :class="{
        'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400':
          cell.isHint,
        'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200':
          !cell.isHint,
      }"
    >
      {{ cell.actualValue }}
    </div>
  </div>
</template>
