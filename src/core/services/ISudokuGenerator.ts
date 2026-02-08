import type { DifficultyType } from "../../domain/types/Difficulty";
import type { ICell } from "../entities/ICell";

export interface ISudokuGenerator {
  generate(difficulty: DifficultyType): ICell[];
}
