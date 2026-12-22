import type { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";

export abstract class BudgetRepositoryPort {
  abstract findById(id: string): Promise<MonthBudgetAggregate | null>;
  abstract save(budget: MonthBudgetAggregate): Promise<void>;
}
