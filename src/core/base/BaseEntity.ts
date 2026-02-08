import type { IEntity } from "./IEntity";

export abstract class BaseEntity implements IEntity{
  readonly id: string;
  readonly createdAt: Date;

  constructor() {
    this.id = crypto.randomUUID();
    this.createdAt = new Date();
  }
}