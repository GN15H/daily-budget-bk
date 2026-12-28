import type { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";
import type { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";

export abstract class ExpenseRepositoryPort {
  abstract add(expense: ExpenseAggregate): Promise<void>;
  abstract update(expense: ExpenseAggregate): Promise<void>;
  abstract delete(expenseId: string): Promise<void>;
  abstract findById(expenseId: string): Promise<ExpenseAggregate | null>;
  abstract getExpenseByMonthBudget(
    monthBudget: MonthBudgetAggregate,
  ): Promise<ExpenseAggregate[]>;
}
