import { describe, it, expect } from "vitest";
import { LOCAL_STORAGE } from "../../../../domain/constants/LocalStorageConstants";

describe("LocalStorage Constants Validation", () => {
  it("should have the correct key for language settings", () => {
    expect(LOCAL_STORAGE.LANGUAGE).toBe("sudoku-lang");
  });

  it("should have the correct key for leaders board records", () => {
    expect(LOCAL_STORAGE.LEADERS).toBe("sudoku-leaders");
  });

  it("should ensure keys are unique to prevent data collisions", () => {
    expect(LOCAL_STORAGE.LANGUAGE).not.toBe(LOCAL_STORAGE.LEADERS);
  });
});
