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

  static create({
    budgetId,
    name,
    description,
  }: {
    budgetId: string;
    name: string;
    description: string;
  }): Category {
    return new Category(crypto.randomUUID(), budgetId, name, description);
  }
}
