import { LOCAL_STORAGE } from "@/domain/constants/LocalStorageConstants";
import { defineStore } from "pinia";
import { ref } from "vue";
import { THEME_TYPES } from "../constants/ThemeConstants";

/**
 * Store for managing the application's visual theme (Dark/Light mode).
 * Handles theme persistence in LocalStorage and DOM class manipulation.
 */
export const useThemeStore = defineStore("theme", () => {
  const savedTheme = localStorage.getItem(LOCAL_STORAGE.THEME);
  const isDark = ref(savedTheme === THEME_TYPES.DARK);

  /**
   * Toggles the current theme between Dark and Light modes.
   * Automatically triggers the DOM and Storage update.
   */
  const toggleTheme = () => {
    isDark.value = !isDark.value;
    updateTheme();
  };

  /**
   * Syncs the current 'isDark' state with the document root class and LocalStorage.
   * Adds/removes the 'dark' class on the <html> element for Tailwind CSS support.
   */
  const updateTheme = () => {
    if (isDark.value) {
      document.documentElement.classList.add(THEME_TYPES.DARK);
      localStorage.setItem(LOCAL_STORAGE.THEME, THEME_TYPES.DARK);
    } else {
      document.documentElement.classList.remove(THEME_TYPES.DARK);
      localStorage.setItem(LOCAL_STORAGE.THEME, THEME_TYPES.LIGHT);
    }
  };

  return { isDark, toggleTheme, updateTheme };
});
