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

  public registerCategory({
    name,
    description,
  }: {
    name: string;
    description: string;
  }): void {
    const categoryExists = this.categories.some((c) => c.name == name);

    if (categoryExists) {
      throw new Error("Category already exists");
    }

    this.categories.push(
      Category.create({
        budgetId: this.budgetId,
        name: name,
        description: description,
      }),
    );
  }

  public updateCategory(category: Category): void {
    const categoryExists = this.categories.some(
      (c) => c.name == category.name || c.id == category.id,
    );

    if (categoryExists) {
      throw new Error("Category already exists");
    }

    const categoryToUpdateIdx = this.categories.findIndex(
      (c) => c.id == category.id,
    );

    this.categories[categoryToUpdateIdx] = category;
  }

  getCategories(): readonly Category[] {
    return this.categories;
  }
}
