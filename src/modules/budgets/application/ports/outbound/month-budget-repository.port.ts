import type { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import type { YearMonth } from "../../../domain/value-objects/year-month.ts";

export abstract class MonthBudgetRepositoryPort {
  abstract findById(id: string): Promise<MonthBudgetAggregate | null>;
  abstract findByBudgetAndDate(
    budgetId: string,
    yearMonth: YearMonth,
  ): Promise<MonthBudgetAggregate | null>;
  abstract update(monthBudget: MonthBudgetAggregate): Promise<void>;
  abstract add(monthBudget: MonthBudgetAggregate): Promise<void>;
}
