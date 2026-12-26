import { CategoryBudgetIdError } from "../errors/category-budget-id.error.ts";
import { CategoryNameError } from "../errors/category-name.error.ts";

export interface CategoryProps {
  id: string;
  budgetId: string;
  name: string;
  description: string;
}
export class Category {
  public readonly id: string;
  public readonly budgetId: string;
  private _name: string;
  private _description: string;

  constructor({ id, budgetId, name, description }: CategoryProps) {
    this.id = id;
    this.budgetId = budgetId;
    this._name = name;
    this._description = description;
  }

  get name(): string {
    return this._name;
  }

  get description(): string {
    return this._description;
  }

  static create({
    id,
    budgetId,
    name,
    description,
  }: {
    id?: string;
    budgetId: string;
    name: string;
    description: string;
  }): Category {
    if (name.length == 0) {
      throw new CategoryNameError();
    }
    if (budgetId.length == 0) {
      throw new CategoryBudgetIdError();
    }

    return new Category({
      id: id ?? crypto.randomUUID(),
      budgetId: budgetId,
      name: name,
      description: description,
    });
  }

  update({ name, description }: { name: string; description?: string }) {
    if (name.length == 0) {
      throw new CategoryNameError();
    }
    this._name = name;
    this._description = description ?? this._description;
  }
}
