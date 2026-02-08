import { describe, it, expect } from "vitest";
import { SudokuScore } from "../../../../domain/entities/SudokuScore";
import { GAME_RULES } from "../../../../domain/constants/SudokuConstants";

const SCORE_INITIAL_MOCKS = {
  POINTS: 0,
  HINTS: 10,
  ERRORS: 0,
  TIME: 0,
};

describe("SudokuScore Entity", () => {
  it("should initialize with correct default values from GAME_RULES", () => {
    const score = new SudokuScore();

    expect(score.points).toBe(SCORE_INITIAL_MOCKS.POINTS);
    expect(score.points).toBe(GAME_RULES.INITIAL_SCORE);

    expect(score.hintsRemaining).toBe(SCORE_INITIAL_MOCKS.HINTS);
    expect(score.hintsRemaining).toBe(GAME_RULES.MAX_HINTS);

    expect(score.errorCount).toBe(SCORE_INITIAL_MOCKS.ERRORS);
    expect(score.secondsElapsed).toBe(SCORE_INITIAL_MOCKS.TIME);
  });

  it("should be able to update score properties during gameplay", () => {
    const score = new SudokuScore();

    score.points += 5;
    score.errorCount += 1;
    score.hintsRemaining -= 1;
    score.secondsElapsed = 120;

    expect(score.points).toBe(5);
    expect(score.errorCount).toBe(1);
    expect(score.hintsRemaining).toBe(9);
    expect(score.secondsElapsed).toBe(120);
  });

  it("should maintain inheritance from BaseEntity", () => {
    const score = new SudokuScore();
    expect(score).toHaveProperty("id");
    expect(score).toHaveProperty("createdAt");
  });
});
