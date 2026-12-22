import type { RegisterCategoryInput } from "../../application/use-cases/register-category/register-category.input.ts";

export class Category {
  public readonly id: string;
  public readonly budgetId: string;
  public name: string;
  public description: string;

  constructor(id: string, budgetId: string, name: string, description: string) {
    this.id = id;
    this.budgetId = budgetId;
    this.name = name;
    this.description = description;
  }

  static fromRegisterCategoryInput(input: RegisterCategoryInput): Category {
    return new Category(
      crypto.randomUUID(),
      input.budgetId,
      input.name,
      input.description,
    );
  }
}
