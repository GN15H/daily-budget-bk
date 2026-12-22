import { Expense } from "../entities/expense.ts";

export interface MonthBudgetAggregateProps {
  monthBudgetId: string;
  budgetId: string;
  expenses: Expense[];
  date: Date;
  budgetValue: number;
}

export class MonthBudgetAggregate {
  monthBudgetId: string;
  budgetId: string;
  date: Date;
  budgetValue: number;
  private expenses: Expense[];

  constructor({
    monthBudgetId,
    budgetId,
    expenses,
    date,
    budgetValue,
  }: MonthBudgetAggregateProps) {
    this.monthBudgetId = monthBudgetId;
    this.budgetId = budgetId;
    this.expenses = expenses;
    this.date = date;
    this.budgetValue = budgetValue;
  }

  static create({
    date,
    budgetValue,
    budgetId,
    expenses,
  }: {
    budgetId: string;
    date: Date;
    budgetValue: number;
    expenses: Expense[];
  }): MonthBudgetAggregate {
    return new MonthBudgetAggregate({
      monthBudgetId: crypto.randomUUID(),
      budgetId,
      date,
      budgetValue,
      expenses,
    });
  }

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
