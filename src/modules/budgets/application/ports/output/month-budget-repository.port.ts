import type { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";

export abstract class MonthBudgetRepositoryPort {
  abstract findByIdAndDate(
    id: string,
    date: Date,
  ): Promise<MonthBudgetAggregate | null>;
  abstract update(monthBudget: MonthBudgetAggregate): Promise<void>;
  abstract create(monthBudget: MonthBudgetAggregate): Promise<void>;
}
