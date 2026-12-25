import { ExpenseRepositoryPort } from "../../../application/ports/output/expense-repository.port.ts";
import type { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";

export class InMemoryExpenseRepositoryAdapter extends ExpenseRepositoryPort {
  private expenses: ExpenseAggregate[];

  constructor() {
    super();
    this.expenses = [];
  }
  async registerExpense(expense: ExpenseAggregate): Promise<void> {
    this.expenses.push(expense);
  }
  async updateExpense(expense: ExpenseAggregate): Promise<void> {
    const expenseToUpdateIdx = this.expenses.findIndex(
      (e) => e.id == expense.id,
    );
    if (expenseToUpdateIdx == -1) {
      throw new Error("Expense to update does not exist");
    }
    this.expenses[expenseToUpdateIdx] = expense;
  }

  async deleteExpense(expenseId: string): Promise<void> {
    const expenseToUpdateIdx = this.expenses.findIndex(
      (e) => e.id == expenseId,
    );
    if (expenseToUpdateIdx == -1) {
      throw new Error("Expense to delete does not exist");
    }
    this.expenses.splice(expenseToUpdateIdx, 1);
  }

  printState() {
    this.expenses.forEach((e) => console.log(e));
  }
}
