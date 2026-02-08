import { describe, it, expect } from "vitest";
import { GameStatus } from "../../../../domain/types/GameStatus";

const EXPECTED_STATUS = {
  IDLE: "IDLE",
  PLAYING: "PLAYING",
  PAUSED: "PAUSED",
  WON: "WON",
  TOTAL_COUNT: 4,
} as const;

describe("GameStatus Constant Validation", () => {
  it("should contain all required game states with correct values", () => {
    expect(GameStatus.IDLE).toBe(EXPECTED_STATUS.IDLE);
    expect(GameStatus.PLAYING).toBe(EXPECTED_STATUS.PLAYING);
    expect(GameStatus.PAUSED).toBe(EXPECTED_STATUS.PAUSED);
    expect(GameStatus.WON).toBe(EXPECTED_STATUS.WON);
  });

  it("should have exactly the expected number of status definitions", () => {
    const keys = Object.keys(GameStatus);
    expect(keys.length).toBe(EXPECTED_STATUS.TOTAL_COUNT);
  });

  it("should be an immutable object", () => {
    expect(Object.isFrozen(GameStatus)).toBe(true);
  });

  it("should ensure keys match their respective values", () => {
    (
      Object.keys(EXPECTED_STATUS) as Array<keyof typeof EXPECTED_STATUS>
    ).forEach((key) => {
      if (key !== "TOTAL_COUNT") {
        expect(GameStatus[key]).toBe(key);
      }
    });
  });
});
