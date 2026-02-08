import { describe, it, expect } from "vitest";
import { THEME_TYPES } from "../../../../presentation/constants/ThemeConstants";

describe("ThemeConstants", () => {
  it("should have correct values and types", () => {
    expect(THEME_TYPES.DARK).toBe("dark");
    expect(THEME_TYPES.LIGHT).toBe("light");
  });
  it("should be immutable (as const)", () => {
    expect(Object.isFrozen(THEME_TYPES)).toBe(true);
  });

  it("should contain only defined themes", () => {
    const keys = Object.keys(THEME_TYPES);
    expect(keys).toContain("DARK");
    expect(keys).toContain("LIGHT");
    expect(keys).toHaveLength(2);
  });
});
