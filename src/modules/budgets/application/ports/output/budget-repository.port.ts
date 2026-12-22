import type { BudgetAggregate } from "../../../domain/aggregates/budget.aggregate.ts";

export abstract class BudgetRepositoryPort {
  abstract findById(id: string): Promise<BudgetAggregate | null>;
  abstract save(budget: BudgetAggregate): Promise<void>;
}
