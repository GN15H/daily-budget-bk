import { BudgetRepositoryPort } from "../../../application/ports/output/budget-repository.port.ts";
import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import { Budget } from "../../../domain/entities/budget.ts";
import { Category } from "../../../domain/entities/category.ts";

export class InMemoryBudgetRepositoryAdapter extends BudgetRepositoryPort {
  private aggregates: MonthBudgetAggregate[];

  constructor() {
    super();
    const budget = new Budget("1", "budgetsote", "descri");
    const category = new Category("1", budget.id, "cate", "descricate");
    this.aggregates = [
      new MonthBudgetAggregate(budget, [category], [], new Date()),
    ];
  }

  findById(id: string): Promise<MonthBudgetAggregate | null> {
    const budget = this.aggregates.find((a) => a.budget.id == id);
    return new Promise((resolve) => {
      resolve(budget ?? null);
    });
  }

  save(budget: MonthBudgetAggregate): Promise<void> {
    const budgetToUpdate = this.aggregates.findIndex(
      (a) => a.budget.id == budget.budget.id,
    );
    this.aggregates[budgetToUpdate] = budget;
    return new Promise((resolve) => {
      resolve();
    });
  }

  printState() {
    this.aggregates.forEach((a) => console.log(a));
  }
}
