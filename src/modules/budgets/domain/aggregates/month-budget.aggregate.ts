import { MonthBudgetValueError } from "../errors/month-budget-value.error.ts";

export interface MonthBudgetAggregateProps {
  id: string;
  budgetId: string;
  date: Date;
  budgetValue: number;
}

export class MonthBudgetAggregate {
  public readonly id: string;
  public readonly budgetId: string;
  public readonly date: Date;
  private _budgetValue: number;

  constructor({
    id: monthBudgetId,
    budgetId,
    date,
    budgetValue,
  }: MonthBudgetAggregateProps) {
    this.id = monthBudgetId;
    this.budgetId = budgetId;
    this.date = date;
    this._budgetValue = budgetValue;
  }

  get budgetValue(): number {
    return this._budgetValue;
  }

  static create({
    date,
    budgetValue,
    budgetId,
  }: {
    budgetId: string;
    date: Date;
    budgetValue: number;
  }): MonthBudgetAggregate {
    if (budgetValue <= 0 || Number.isNaN(budgetValue)) {
      throw new MonthBudgetValueError();
    }
    return new MonthBudgetAggregate({
      id: crypto.randomUUID(),
      budgetId,
      date,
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
