import { MonthBudgetRepositoryPort } from "../../../application/ports/output/month-budget-repository.port.ts";
import { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";
import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
// import { Budget } from "../../../domain/entities/budget.ts";

export class InMemoryMonthBudgetRepositoryAdapter extends MonthBudgetRepositoryPort {
  private aggregates: MonthBudgetAggregate[];

  constructor() {
    super();
    // const budget = new Budget("1", "name", "desc");
    const expense = new ExpenseAggregate({
      id: "1",
      categoryId: "1",
      tag: "tag",
      value: 2000,
      date: new Date(),
    });
    this.aggregates = [
      new MonthBudgetAggregate({
        id: "1",
        budgetId: "1",
        date: new Date(),
        budgetValue: 4000,
      }),
    ];
  }

  async findByIdAndDate(
    id: string,
    date: Date,
  ): Promise<MonthBudgetAggregate | null> {
    const monthBudget = this.aggregates.find((a) => {
      return (
        a.budgetId == id &&
        date.getMonth() == a.date.getMonth() &&
        date.getFullYear() == a.date.getFullYear()
      );
    });
    return monthBudget ?? null;
  }

  async update(monthBudget: MonthBudgetAggregate): Promise<void> {
    const idx = this.aggregates.findIndex(
      (a) =>
        a.budgetId == monthBudget.budgetId &&
        monthBudget.date.getFullYear() == a.date.getFullYear() &&
        monthBudget.date.getMonth() == a.date.getMonth(),
    );
    if (idx == -1) {
      throw new Error("Budget does not exist");
    } else {
      this.aggregates[idx] = monthBudget;
    }
  }

  async create(monthBudget: MonthBudgetAggregate): Promise<void> {
    const idx = this.aggregates.findIndex(
      (a) =>
        a.budgetId == monthBudget.budgetId &&
        monthBudget.date.getFullYear() == a.date.getFullYear() &&
        monthBudget.date.getMonth() == a.date.getMonth(),
    );
    if (idx == -1) {
      this.aggregates.push(monthBudget);
    } else {
      throw new Error("Month budget already exists");
    }
  }

  printCategoryState() {
    this.aggregates.forEach((a) => console.log(a));
  }
}
