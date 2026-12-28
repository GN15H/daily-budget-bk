import { MonthBudgetRepositoryPort } from "../../../application/ports/outbound/month-budget-repository.port.ts";
import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import { YearMonth } from "../../../domain/value-objects/year-month.ts";

export class InMemoryMonthBudgetRepositoryAdapter extends MonthBudgetRepositoryPort {
  private aggregates: MonthBudgetAggregate[];

  constructor() {
    super();
    this.aggregates = [
      new MonthBudgetAggregate({
        id: "1",
        budgetId: "1",
        yearMonth: YearMonth.create(2026, 12),
        budgetValue: 4000,
      }),
    ];
  }

  async findById(id: string): Promise<MonthBudgetAggregate | null> {
    const monthBudget = this.aggregates.find((a) => {
      return a.id == id;
    });
    return monthBudget ?? null;
  }

  async update(monthBudget: MonthBudgetAggregate): Promise<void> {
    const idx = this.aggregates.findIndex(
      (a) =>
        a.budgetId == monthBudget.budgetId &&
        monthBudget.yearMonth.equals(a.yearMonth),
    );
    if (idx == -1) {
      throw new Error("Budget does not exist");
    } else {
      this.aggregates[idx] = monthBudget;
    }
  }

  async add(monthBudget: MonthBudgetAggregate): Promise<void> {
    const idx = this.aggregates.findIndex(
      (a) =>
        a.budgetId == monthBudget.budgetId &&
        monthBudget.yearMonth.equals(a.yearMonth),
    );
    if (idx == -1) {
      this.aggregates.push(monthBudget);
    } else {
      throw new Error("Month budget already exists");
    }
  }

  async findByBudgetAndDate(
    budgetId: string,
    yearMonth: YearMonth,
  ): Promise<MonthBudgetAggregate | null> {
    return (
      this.aggregates.find(
        (a) => a.budgetId == budgetId && a.yearMonth.equals(yearMonth),
      ) ?? null
    );
  }

  printCategoryState() {
    this.aggregates.forEach((a) => console.log(a));
  }
}
