import { BudgetRepositoryPort } from "../../../application/ports/output/budget-repository.port.ts";
import { BudgetAggregate } from "../../../domain/aggregates/budget.aggregate.ts";
import { Category } from "../../../domain/entities/category.ts";

export class InMemoryBudgetRepositoryAdapter extends BudgetRepositoryPort {
  private aggregates: BudgetAggregate[];

  constructor() {
    super();
    const category = new Category("1", "1", "cate", "desc");
    const category2 = new Category("2", "1", "cate", "desc");
    this.aggregates = [
      new BudgetAggregate({
        budgetId: "1",
        name: "name",
        categories: [category, category2],
        description: "desc",
      }),
    ];
  }

  async findById(id: string): Promise<BudgetAggregate | null> {
    const budget = this.aggregates.find((a) => a.budgetId == id);
    return budget ?? null;
  }

  async save(budget: BudgetAggregate): Promise<void> {
    const budgetToUpdate = this.aggregates.findIndex(
      (a) => a.budgetId == budget.budgetId,
    );
    if (budgetToUpdate == -1) this.aggregates.push(budget);
    else this.aggregates[budgetToUpdate] = budget;
  }

  printCategoryState() {
    this.aggregates.forEach((a) => console.log(a));
  }

  // printExpensesState() {
  //   this.aggregates.forEach((a) => console.log(a));
  // }
}
