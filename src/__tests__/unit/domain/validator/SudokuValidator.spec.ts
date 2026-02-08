import { describe, it, expect } from "vitest";
import { SudokuValidator } from "../../../../domain/validator/SudokuValidator";

const VALIDATOR_MOCKS = {
  EMPTY_GRID: Array.from({ length: 9 }, () => Array(9).fill(0)) as number[][],

  ROW_CONFLICT_GRID: [
    [5, 0, 0, 0, 0, 0, 0, 0, 0],
    ...Array.from({ length: 8 }, () => Array(9).fill(0)),
  ] as number[][],

  COL_CONFLICT_GRID: [
    [3, 0, 0, 0, 0, 0, 0, 0, 0],
    ...Array.from({ length: 8 }, () => Array(9).fill(0)),
  ] as number[][],

  BOX_CONFLICT_GRID: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 9, 0, 0, 0, 0, 0, 0, 0],
    ...Array.from({ length: 7 }, () => Array(9).fill(0)),
  ] as number[][],

  NUMBERS: {
    VALID: 7,
    CONFLICT_ROW: 5,
    CONFLICT_COL: 3,
    CONFLICT_BOX: 9,
  },
};

describe("SudokuValidator Logic", () => {
  it("should return true for a valid number in an empty cell", () => {
    const isValid = SudokuValidator.isValid(
      VALIDATOR_MOCKS.EMPTY_GRID,
      0,
      0,
      VALIDATOR_MOCKS.NUMBERS.VALID
    );
    expect(isValid).toBe(true);
  });

  it("should return false if the number exists in the same row", () => {
    const isValid = SudokuValidator.isValid(
      VALIDATOR_MOCKS.ROW_CONFLICT_GRID,
      0,
      5,
      VALIDATOR_MOCKS.NUMBERS.CONFLICT_ROW
    );
    expect(isValid).toBe(false);
  });

  it("should return false if the number exists in the same column", () => {
    const isValid = SudokuValidator.isValid(
      VALIDATOR_MOCKS.COL_CONFLICT_GRID,
      5,
      0,
      VALIDATOR_MOCKS.NUMBERS.CONFLICT_COL
    );
    expect(isValid).toBe(false);
  });

  it("should return false if the number exists in the same 3x3 subgrid", () => {
    const isValid = SudokuValidator.isValid(
      VALIDATOR_MOCKS.BOX_CONFLICT_GRID,
      0,
      0,
      VALIDATOR_MOCKS.NUMBERS.CONFLICT_BOX
    );
    expect(isValid).toBe(false);
  });
});
