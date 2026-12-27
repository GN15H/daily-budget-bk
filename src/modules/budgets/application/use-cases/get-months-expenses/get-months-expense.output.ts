import type { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";

export interface GetMonthsExpenseOutput {
  expenses: ExpenseAggregate[];
}
