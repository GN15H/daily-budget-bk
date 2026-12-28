import type { BudgetAggregate } from "../../../domain/aggregates/budget.aggregate.ts";

export abstract class BudgetRepositoryPort {
  abstract findById(
    id: string,
    memberSub: string,
  ): Promise<BudgetAggregate | null>;
  abstract add(budget: BudgetAggregate): Promise<void>;
  abstract update(budget: BudgetAggregate): Promise<void>;
  abstract getAll(memberSub: string): Promise<BudgetAggregate[]>;
}
