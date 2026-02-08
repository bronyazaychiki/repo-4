export interface ICell {
  value: number | null;
  actualValue: number;
  isFixed: boolean;
  isInvalid: boolean;
  isDraft: boolean;
  isHint: boolean;
  subGridIndex: number;
}
