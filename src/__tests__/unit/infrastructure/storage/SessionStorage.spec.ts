/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { SessionStorage } from "../../../../infrastructure/storage/SessionStorage";

const SESSION_MOCKS = {
  KEY: "session_test_key",
  VALUE: "session_test_value",
  OTHER_KEY: "another_key",
  OTHER_VALUE: "another_value",
} as const;

describe("SessionStorage Infrastructure", () => {
  let storage: SessionStorage;

  beforeEach(() => {
    sessionStorage.clear();
    vi.clearAllMocks();
    storage = new SessionStorage();
  });

  describe("Core Operations", () => {
    it("should set and retrieve an item from sessionStorage", () => {
      const setItemSpy = vi.spyOn(Storage.prototype, "setItem");
      const getItemSpy = vi.spyOn(Storage.prototype, "getItem");

      storage.setItem(SESSION_MOCKS.KEY, SESSION_MOCKS.VALUE);
      expect(setItemSpy).toHaveBeenCalledWith(
        SESSION_MOCKS.KEY,
        SESSION_MOCKS.VALUE
      );

      const result = storage.getItem(SESSION_MOCKS.KEY);
      expect(getItemSpy).toHaveBeenCalledWith(SESSION_MOCKS.KEY);
      expect(result).toBe(SESSION_MOCKS.VALUE);
    });

    it("should remove a specific item", () => {
      storage.setItem(SESSION_MOCKS.KEY, SESSION_MOCKS.VALUE);
      const removeItemSpy = vi.spyOn(Storage.prototype, "removeItem");

      storage.removeItem(SESSION_MOCKS.KEY);

      expect(removeItemSpy).toHaveBeenCalledWith(SESSION_MOCKS.KEY);
      expect(storage.getItem(SESSION_MOCKS.KEY)).toBeNull();
    });

    it("should clear the entire sessionStorage", () => {
      storage.setItem(SESSION_MOCKS.KEY, SESSION_MOCKS.VALUE);
      storage.setItem(SESSION_MOCKS.OTHER_KEY, SESSION_MOCKS.OTHER_VALUE);
      const clearSpy = vi.spyOn(Storage.prototype, "clear");

      storage.clear();

      expect(clearSpy).toHaveBeenCalled();
      expect(storage.getItem(SESSION_MOCKS.KEY)).toBeNull();
      expect(storage.getItem(SESSION_MOCKS.OTHER_KEY)).toBeNull();
    });
  });

  describe("Edge Cases", () => {
    it("should return null if the requested key does not exist", () => {
      const result = storage.getItem("non_existent_session_key");
      expect(result).toBeNull();
    });

    it("should correctly identify keys by index using key() method", () => {
      storage.setItem(SESSION_MOCKS.KEY, SESSION_MOCKS.VALUE);
      const keySpy = vi.spyOn(Storage.prototype, "key");

      const keyName = storage.key(0);

      expect(keySpy).toHaveBeenCalledWith(0);
      expect(keyName).toBe(SESSION_MOCKS.KEY);
    });
  });
});
