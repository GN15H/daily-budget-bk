import { Expense } from "../entities/expense.ts";

export class MonthBudgetAggregate {
  budgetId: string;
  date: Date;
  private expenses: Expense[];

  constructor(budgetId: string, expenses: Expense[], date: Date) {
    this.budgetId = budgetId;
    this.expenses = expenses;
    this.date = date;
  }

  //Should it receive the input or the entity?
  public registerExpense({
    value,
    categoryId,
    date,
  }: {
    value: number;
    categoryId: string;
    date: Date;
  }): void {
    if (date > new Date()) {
      throw new Error("Not valid future date");
    }

    if (
      date.getFullYear() &&
      this.date.getFullYear() &&
      date.getMonth() != this.date.getMonth()
    ) {
      throw new Error("Expense not belonging to working month");
    }

    const expenseExists = this.expenses.some(
      (e) => e.date.getTime() === date.getTime() && e.categoryId === categoryId,
    );
    if (expenseExists) {
      throw new Error("An expense with that date and category already exists");
    }

    this.expenses.push(
      Expense.create({
        value,
        date,
        categoryId,
      }),
    );
  }

  public getExpenses(): readonly Expense[] {
    return this.expenses;
  }
}
