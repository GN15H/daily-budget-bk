import type { Expense } from "../../../domain/entities/expense.ts";

export abstract class ExpenseRepositoryPort {
  abstract registerExpense(expense: Expense): Promise<void>;
  abstract deleteExpense(epxenseId: string): Promise<void>;
  abstract updateExpense(expense: Expense): Promise<void>;
}
