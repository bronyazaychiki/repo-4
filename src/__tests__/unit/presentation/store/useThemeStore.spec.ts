import { describe, it, expect, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useThemeStore } from "../../../../presentation/store/useThemeStore";
import { LOCAL_STORAGE } from "../../../../domain/constants/LocalStorageConstants";

describe("useThemeStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    
    vi.clearAllMocks();
  });

  it("should initialize with light mode if localStorage is empty", () => {
    const store = useThemeStore();
    expect(store.isDark).toBe(false);
  });

  it("should initialize with dark mode if localStorage has dark", () => {
    localStorage.setItem(LOCAL_STORAGE.THEME, "dark");
    const store = useThemeStore();
    expect(store.isDark).toBe(true);
  });

  describe("toggleTheme", () => {
    it("should switch from light to dark and update DOM/LocalStorage", () => {
      const store = useThemeStore();
      
      expect(store.isDark).toBe(false);
      
      store.toggleTheme();
      
      expect(store.isDark).toBe(true);
      expect(document.documentElement.classList.contains("dark")).toBe(true);
      expect(localStorage.getItem(LOCAL_STORAGE.THEME)).toBe("dark");
    });

    it("should switch from dark to light and remove dark class", () => {
      localStorage.setItem(LOCAL_STORAGE.THEME, "dark");
      const store = useThemeStore();
      store.updateTheme(); 
      
      store.toggleTheme();
      
      expect(store.isDark).toBe(false);
      expect(document.documentElement.classList.contains("dark")).toBe(false);
      expect(localStorage.getItem(LOCAL_STORAGE.THEME)).toBe("light");
    });
  });

  describe("updateTheme", () => {
    it("should add 'dark' class to html element when isDark is true", () => {
      const store = useThemeStore();
      store.isDark = true;
      
      store.updateTheme();
      
      expect(document.documentElement.classList.contains("dark")).toBe(true);
    });

    it("should remove 'dark' class from html element when isDark is false", () => {
      document.documentElement.classList.add("dark");
      const store = useThemeStore();
      store.isDark = false;
      
      store.updateTheme();
      
      expect(document.documentElement.classList.contains("dark")).toBe(false);
    });
  });
});