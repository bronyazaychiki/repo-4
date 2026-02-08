<script setup lang="ts">
defineProps<{
  isCompleted: boolean;
}>();
</script>

<template>
  <div
    class="grid grid-cols-3 border border-slate-400 transition-all duration-500"
    :class="{
      'ring-4 ring-green-400 z-10 scale-[1.02] bg-green-50': isCompleted,
    }"
  >
    <slot />
  </div>
</template>
