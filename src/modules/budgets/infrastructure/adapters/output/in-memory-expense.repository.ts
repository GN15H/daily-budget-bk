import {
  ExpenseRepositoryPort,
  type CreateExpenseCommand,
} from "../../../application/ports/output/expense-repository.port.ts";
import { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";

export class InMemoryExpenseRepositoryAdapter extends ExpenseRepositoryPort {
  private expenses: ExpenseAggregate[];

  constructor() {
    super();
    this.expenses = [];
  }
  async registerExpense(expense: CreateExpenseCommand): Promise<void> {
    this.expenses.push(
      new ExpenseAggregate({
        id: expense.id,
        monthBudgetId: expense.monthBudgetId,
        tag: expense.tag,
        value: expense.value,
        date: expense.date,
        categoryId: expense.categoryId,
      }),
    );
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
