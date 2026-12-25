import type { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";

export abstract class ExpenseRepositoryPort {
  abstract registerExpense(expense: ExpenseAggregate): Promise<void>;
  abstract deleteExpense(epxenseId: string): Promise<void>;
  abstract updateExpense(expense: ExpenseAggregate): Promise<void>;
}
