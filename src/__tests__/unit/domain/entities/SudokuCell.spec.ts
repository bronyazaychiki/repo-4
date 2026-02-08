import { describe, it, expect } from "vitest";
import { SudokuCell } from "../../../../domain/entities/SudokuCell";

const CELL_MOCKS = {
  ACTUAL_VALUE: 5,
  SUBGRID_INDEX: 1,
  FIXED: true,
  NOT_FIXED: false
};

describe("SudokuCell Entity", () => {
  
  describe("Initialization", () => {
    it("should initialize a FIXED cell with its actual value", () => {
      const cell = new SudokuCell(
        CELL_MOCKS.ACTUAL_VALUE, 
        CELL_MOCKS.FIXED, 
        CELL_MOCKS.SUBGRID_INDEX
      );

      expect(cell.isFixed).toBe(true);
      expect(cell.value).toBe(CELL_MOCKS.ACTUAL_VALUE);
      expect(cell.actualValue).toBe(CELL_MOCKS.ACTUAL_VALUE);
    });

    it("should initialize a NON-FIXED cell with null value", () => {
      const cell = new SudokuCell(
        CELL_MOCKS.ACTUAL_VALUE, 
        CELL_MOCKS.NOT_FIXED, 
        CELL_MOCKS.SUBGRID_INDEX
      );

      expect(cell.isFixed).toBe(false);
      expect(cell.value).toBeNull();
      expect(cell.isInvalid).toBe(false);
    });

    it("should correctly assign subGridIndex", () => {
      const cell = new SudokuCell(
        CELL_MOCKS.ACTUAL_VALUE, 
        CELL_MOCKS.NOT_FIXED, 
        CELL_MOCKS.SUBGRID_INDEX
      );
      
      expect(cell.subGridIndex).toBe(CELL_MOCKS.SUBGRID_INDEX);
    });
  });

  describe("State Management", () => {
    it("should allow changing state properties like isInvalid and isDraft", () => {
      const cell = new SudokuCell(5, false, 0);
      
      expect(cell.isInvalid).toBe(false);
      expect(cell.isDraft).toBe(false);

      cell.isInvalid = true;
      cell.isDraft = true;

      expect(cell.isInvalid).toBe(true);
      expect(cell.isDraft).toBe(true);
    });
  });
});