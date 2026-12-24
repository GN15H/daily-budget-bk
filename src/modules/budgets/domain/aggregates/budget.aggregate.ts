import { Category } from "../entities/category.ts";

interface BudgetAggregateProps {
  budgetId: string;
  name: string;
  description: string;
  categories: Category[];
}

export class BudgetAggregate {
  budgetId: string;
  name: string;
  description: string;
  private categories: Category[];

  constructor({
    budgetId,
    name,
    description,
    categories,
  }: BudgetAggregateProps) {
    this.budgetId = budgetId;
    this.name = name;
    this.description = description;
    this.categories = categories;
  }

  public addCategory({
    name,
    description,
  }: {
    name: string;
    description: string;
  }): void {
    const categoryExists = this.categories.some((c) => c.name == name);

    if (categoryExists) {
      throw new Error("Category with same name already exists");
    }

    this.categories.push(
      Category.create({
        budgetId: this.budgetId,
        name: name,
        description: description,
      }),
    );
  }

  public updateCategory({
    id,
    budgetId,
    name,
    description,
  }: {
    id: string;
    budgetId: string;
    name: string;
    description: string;
  }): void {
    const sameNameCategory = this.categories.some((c) => c.name == name);

    if (sameNameCategory) {
      throw new Error("Category with same name already exists");
    }

    const categoryToUpdateIdx = this.categories.findIndex((c) => c.id == id);

    this.categories[categoryToUpdateIdx] = new Category({
      id: id,
      budgetId: budgetId,
      name: name,
      description: description,
    });
  }

  getCategories(): readonly Category[] {
    return this.categories;
  }
}
