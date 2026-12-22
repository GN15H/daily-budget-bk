import type { RegisterCategoryInput } from "../../application/use-cases/register-category/register-category.input.ts";
import type { Budget } from "../entities/budget.ts";
import { Category } from "../entities/category.ts";
import type { Expense } from "../entities/record.ts";

export class MonthBudgetAggregate {
  budget: Budget;
  categories: Category[];
  expenses: Expense[];
  date: Date;

  constructor(
    budget: Budget,
    categories: Category[],
    expenses: Expense[],
    date: Date,
  ) {
    this.budget = budget;
    this.categories = categories;
    this.expenses = expenses;
    this.date = date;
  }

  private categoryExistsById(categoryId: string): boolean {
    return this.categories.some((c) => c.id == categoryId);
  }

  public registerExpense(expense: Expense): void {
    if (expense.date.getMonth() != this.date.getMonth()) {
      throw new Error("Expense not belonging to working month");
    }

    if (!this.categoryExistsById(expense.categoryId)) {
      throw new Error("Category does not belong to budget");
    }

    const expenseExists = this.expenses.some(
      (e) => e.date == expense.date && e.categoryId == expense.categoryId,
    );
    if (expenseExists) {
      throw new Error("An expense with that date and category already exists");
    }

    this.expenses.push(expense);
  }

  public registerCategory(category: RegisterCategoryInput): void {
    const categoryExists = this.categories.some((c) => c.name == category.name);

    if (categoryExists) {
      throw new Error("Category already exists");
    }

    this.categories.push(Category.fromRegisterCategoryInput(category));
  }

  public updateCategory(category: Category): void {
    if (!this.categoryExistsById(category.id)) {
      throw new Error("Category to update does not exist");
    }

    const categoryToUpdateIdx = this.categories.findIndex(
      (c) => c.id == category.id,
    );

    this.categories[categoryToUpdateIdx] = category;
  }
}
