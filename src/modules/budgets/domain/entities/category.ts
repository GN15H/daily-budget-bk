export interface CategoryProps {
  id: string;
  budgetId: string;
  name: string;
  description: string;
}
export class Category {
  public readonly id: string;
  public readonly budgetId: string;
  public name: string;
  public description: string;

  constructor({ id, budgetId, name, description }: CategoryProps) {
    this.id = id;
    this.budgetId = budgetId;
    this.name = name;
    this.description = description;
  }

  static create({
    budgetId,
    name,
    description,
  }: {
    budgetId: string;
    name: string;
    description: string;
  }): Category {
    if (name.length == 0) {
      throw new Error("Category name must not be empty");
    }
    if (budgetId.length == 0) {
      throw new Error("Category budget id must not be empty");
    }

    return new Category({
      id: crypto.randomUUID(),
      budgetId: budgetId,
      name: name,
      description: description,
    });
  }
}
