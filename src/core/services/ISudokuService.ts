import type { DifficultyType } from "../../domain/types/Difficulty";
import type { ICell } from "../entities/ICell";

export interface ISudokuService {
  startNewGame(difficulty: DifficultyType): ICell[];
  validateMove(cell: ICell, input: number): boolean;
  getFinalBonus(secondsElapsed: number): number;
}
