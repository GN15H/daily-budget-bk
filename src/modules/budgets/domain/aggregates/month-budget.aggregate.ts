import { MonthBudgetValueError } from "../errors/month-budget-value.error.ts";
import type { YearMonth } from "../value-objects/year-month.ts";

export interface MonthBudgetAggregateProps {
  id: string;
  budgetId: string;
  yearMonth: YearMonth;
  budgetValue: number;
}

export class MonthBudgetAggregate {
  public readonly id: string;
  public readonly budgetId: string;
  public readonly yearMonth: YearMonth;
  private _budgetValue: number;

  constructor({
    id: monthBudgetId,
    budgetId,
    yearMonth,
    budgetValue,
  }: MonthBudgetAggregateProps) {
    this.id = monthBudgetId;
    this.budgetId = budgetId;
    this.yearMonth = yearMonth;
    this._budgetValue = budgetValue;
  }

  get budgetValue(): number {
    return this._budgetValue;
  }

  static create({
    yearMonth,
    budgetValue,
    budgetId,
  }: {
    budgetId: string;
    yearMonth: YearMonth;
    budgetValue: number;
  }): MonthBudgetAggregate {
    if (budgetValue <= 0 || Number.isNaN(budgetValue)) {
      throw new MonthBudgetValueError();
    }
    return new MonthBudgetAggregate({
      id: crypto.randomUUID(),
      budgetId,
      yearMonth,
      budgetValue,
    });
  }

  update(budgetValue: number) {
    if (budgetValue <= 0 || Number.isNaN(budgetValue)) {
      throw new MonthBudgetValueError();
    }
    this._budgetValue = budgetValue;
  }
}
