import { ExpenseRepositoryPort } from "../../../application/ports/output/expense-repository.port.ts";
import type { Expense } from "../../../domain/entities/expense.ts";

export class InMemoryExpenseRepositoryAdapter extends ExpenseRepositoryPort {
  private expenses: Expense[];

  constructor() {
    super();
    this.expenses = [];
  }
  async registerExpense(expense: Expense): Promise<void> {
    this.expenses.push(expense);
  }
  async updateExpense(expense: Expense): Promise<void> {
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
