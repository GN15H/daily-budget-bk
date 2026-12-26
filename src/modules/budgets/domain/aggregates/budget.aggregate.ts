import { Category } from "../entities/category.ts";
import { CategoryNameDuplicateError } from "../errors/category-name-duplicate.error.ts";
import { CategoryNameError } from "../errors/category-name.error.ts";
import { CategoryNotRelatedError } from "../errors/category-not-related.error.ts";

export interface BudgetAggregateProps {
  id: string;
  name: string;
  description: string;
  categories: Category[];
}

export class BudgetAggregate {
  public readonly id: string;
  public readonly name: string;
  description: string;
  private categories: Category[];

  constructor({
    id: budgetId,
    name,
    description,
    categories,
  }: BudgetAggregateProps) {
    this.id = budgetId;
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
  }): Omit<Category, "update"> {
    const categoryExists = this.categories.some((c) => c.name == name);

    if (categoryExists) {
      throw new CategoryNameDuplicateError();
    }

    const category = Category.create({
      budgetId: this.id,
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
  }): Omit<Category, "update"> {
    if (name.length == 0) {
      throw new CategoryNameError();
    }
    const sameNameCategory = this.categories.some(
      (c) => c.name === name && c.id !== id,
    );

    if (sameNameCategory) {
      throw new CategoryNameDuplicateError();
    }

    const categoryToUpdate = this.categories.find((c) => c.id == id);

    if (!categoryToUpdate) {
      throw new CategoryNotRelatedError();
    }

    categoryToUpdate.update({
      name: name,
      description: description,
    });

    return categoryToUpdate;
  }

  findCategory(idOrName: string): Omit<Category, "update"> | null {
    return (
      this.categories.find((c) => c.id == idOrName || c.name == idOrName) ??
      null
    );
  }

  getCategories(): readonly Omit<Category, "update">[] {
    return this.categories;
  }
}
