/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { LocalStorage } from "../../../../infrastructure/storage/LocalStorage";

describe("LocalStorage Infrastructure", () => {
  let storage: LocalStorage;

  const TEST_KEY = "test_key";
  const TEST_VALUE = "test_value";

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    storage = new LocalStorage();
  });

  describe("Initialization", () => {
    it("should detect if localStorage is supported", () => {
      expect(storage.localStorageSupported).toBe(true);
    });
  });

  describe("Operations", () => {
    it("should set and get an item correctly", () => {
      const setItemSpy = vi.spyOn(Storage.prototype, "setItem");
      const getItemSpy = vi.spyOn(Storage.prototype, "getItem");

      storage.setItem(TEST_KEY, TEST_VALUE);
      expect(setItemSpy).toHaveBeenCalledWith(TEST_KEY, TEST_VALUE);

      const result = storage.getItem(TEST_KEY);
      expect(getItemSpy).toHaveBeenCalledWith(TEST_KEY);
      expect(result).toBe(TEST_VALUE);
    });

    it("should remove an item correctly", () => {
      storage.setItem(TEST_KEY, TEST_VALUE);
      const removeItemSpy = vi.spyOn(Storage.prototype, "removeItem");

      storage.removeItem(TEST_KEY);

      expect(removeItemSpy).toHaveBeenCalledWith(TEST_KEY);
      expect(storage.getItem(TEST_KEY)).toBeNull();
    });

    it("should clear all items", () => {
      storage.setItem("key1", "val1");
      storage.setItem("key2", "val2");
      const clearSpy = vi.spyOn(Storage.prototype, "clear");

      storage.clear();

      expect(clearSpy).toHaveBeenCalled();
      expect(storage.getItem("key1")).toBeNull();
      expect(storage.getItem("key2")).toBeNull();
    });

    it("should return null for getItem when key does not exist", () => {
      const result = storage.getItem("non_existent");
      expect(result).toBeNull();
    });
  });
});
