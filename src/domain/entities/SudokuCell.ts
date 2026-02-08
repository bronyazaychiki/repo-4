import { BaseEntity } from '../../core/base/BaseEntity';
import type { ICell } from '../../core/entities/ICell';

/**
 * Entity representing a single cell within the Sudoku grid.
 * Maintains the state of user interactions, validation results, and permanent cell properties.
 */
export class SudokuCell extends BaseEntity implements ICell {
  /** The current value entered by the player or the fixed value if pre-filled */
  value: number | null = null;
  
  /** Flag indicating if the current value violates Sudoku rules (row, column, or sub-grid conflicts) */
  isInvalid: boolean = false;
  
  /** Flag indicating if the cell is in 'Draft' (Pencil) mode for temporary notes */
  isDraft: boolean = false;
  
  /** Flag indicating if the current value was provided by the Hint system */
  isHint: boolean = false;
  
  /** The correct solution value for this cell, used for validation */
  readonly actualValue: number;
  
  /** If true, this cell was part of the initial puzzle and cannot be changed by the player */
  readonly isFixed: boolean;
  
  /** The index of the 3x3 sub-grid (block) this cell belongs to (0-8) */
  readonly subGridIndex: number;

  /**
   * Creates a new SudokuCell instance.
   * @param actualValue - The predefined correct value for this cell
   * @param isFixed - Whether the cell is pre-filled at the start of the game
   * @param subGridIndex - The index of the sub-grid (box) containing this cell
   */
  constructor(
    actualValue: number, 
    isFixed: boolean, 
    subGridIndex: number
  ) {
    super();
    this.actualValue = actualValue;
    this.isFixed = isFixed;
    this.subGridIndex = subGridIndex;

    /** If the cell is fixed, initialize it with its correct value immediately */
    if (this.isFixed) {
      this.value = this.actualValue;
    }
  }
}