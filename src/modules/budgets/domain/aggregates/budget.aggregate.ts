import { Category } from "../entities/category.ts";

export interface BudgetAggregateProps {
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
  }): Category {
    if (name.length == 0) {
      throw new Error("Category name must not be empty");
    }
    const categoryExists = this.categories.some((c) => c.name == name);

    if (categoryExists) {
      throw new Error("Category with same name already exists");
    }

    const category = Category.create({
      budgetId: this.budgetId,
      name: name,
      description: description,
    });
    this.categories.push(category);
    return category;
  }

  public updateCategory({
    id,
    name,
    description,
  }: {
    id: string;
    name: string;
    description: string;
  }): Category {
    if (name.length == 0) {
      throw new Error("Category name must not be empty");
    }
    const sameNameCategory = this.categories.some(
      (c) => c.name === name && c.id !== id,
    );

    if (sameNameCategory) {
      throw new Error("Category with same name already exists");
    }

    const categoryToUpdateIdx = this.categories.findIndex((c) => c.id == id);

    if (categoryToUpdateIdx == -1) {
      throw new Error("Category does not exist");
    }

    const updatedCategory = new Category({
      id: id,
      budgetId: this.budgetId,
      name: name,
      description: description,
    });

    this.categories[categoryToUpdateIdx] = updatedCategory;
    return updatedCategory;
  }

  findCategory(idOrName: string): Category | null {
    return (
      this.categories.find((c) => c.id == idOrName || c.name == idOrName) ??
      null
    );
  }

  getCategories(): readonly Category[] {
    return this.categories;
  }
}
