import { ExpenseRepositoryPort } from "../../../application/ports/outbound/expense-repository.port.ts";
import { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";
import type { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";

export class InMemoryExpenseRepositoryAdapter extends ExpenseRepositoryPort {
  private expenses: ExpenseAggregate[];

  constructor() {
    super();
    this.expenses = [];
  }
  async add(expense: ExpenseAggregate): Promise<void> {
    this.expenses.push(expense);
  }

  async update(expense: ExpenseAggregate): Promise<void> {
    const expenseToUpdateIdx = this.expenses.findIndex(
      (e) => e.id == expense.id,
    );
    if (expenseToUpdateIdx == -1) {
      throw new Error("Expense to update does not exist");
    }
    this.expenses[expenseToUpdateIdx] = expense;
  }

  async findById(expenseId: string): Promise<ExpenseAggregate | null> {
    return this.expenses.find((e) => e.id == expenseId) ?? null;
  }

  async delete(expenseId: string): Promise<void> {
    const expenseToUpdateIdx = this.expenses.findIndex(
      (e) => e.id == expenseId,
    );
    if (expenseToUpdateIdx == -1) {
      throw new Error("Expense to delete does not exist");
    }
    this.expenses.splice(expenseToUpdateIdx, 1);
  }

  async getExpenseByMonthBudget(
    monthBudget: MonthBudgetAggregate,
  ): Promise<ExpenseAggregate[]> {
    return this.expenses.filter((e) => e.monthBudgetId == monthBudget.budgetId);
  }

  printState() {
    this.expenses.forEach((e) => console.log(e));
  }
}
