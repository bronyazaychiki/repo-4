import { describe, it, expect } from "vitest";
import { Difficulty } from "../../../../domain/types/Difficulty";

const EXPECTED_DIFFICULTIES = {
  BEGINNER: "BEGINNER",
  INTERMEDIATE: "INTERMEDIATE",
  HARD: "HARD",
  EXPERT: "EXPERT",
};

describe("Difficulty Constant Validation", () => {
  it("should contain exactly the 4 required difficulty levels", () => {
    const keys = Object.keys(Difficulty);

    expect(keys.length).toBe(4);
    expect(keys).toContain("BEGINNER");
    expect(keys).toContain("INTERMEDIATE");
    expect(keys).toContain("HARD");
    expect(keys).toContain("EXPERT");
  });

  it("should have matching keys and values (as const check)", () => {
    expect(Difficulty.BEGINNER).toBe(EXPECTED_DIFFICULTIES.BEGINNER);
    expect(Difficulty.INTERMEDIATE).toBe(EXPECTED_DIFFICULTIES.INTERMEDIATE);
    expect(Difficulty.HARD).toBe(EXPECTED_DIFFICULTIES.HARD);
    expect(Difficulty.EXPERT).toBe(EXPECTED_DIFFICULTIES.EXPERT);
  });

  it("should be immutable due to 'as const' declaration", () => {
    expect(Object.isFrozen(Difficulty)).toBe(true);
  });
});
