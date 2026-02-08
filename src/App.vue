<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useThemeStore } from "./presentation/store/useThemeStore";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const { t, locale } = useI18n();
const route = useRoute();

const themeStore = useThemeStore();

watch(locale, () => {
  if (route.meta.title) {
    document.title = t(route.meta.title as string);
  }
});

onMounted(() => {
  themeStore.updateTheme();
});
</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
