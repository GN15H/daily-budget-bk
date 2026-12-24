export interface MonthBudgetAggregateProps {
  id: string;
  budgetId: string;
  date: Date;
  budgetValue: number;
}

export class MonthBudgetAggregate {
  monthBudgetId: string;
  budgetId: string;
  date: Date;
  budgetValue: number;

  constructor({
    id: monthBudgetId,
    budgetId,
    date,
    budgetValue,
  }: MonthBudgetAggregateProps) {
    this.monthBudgetId = monthBudgetId;
    this.budgetId = budgetId;
    this.date = date;
    this.budgetValue = budgetValue;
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
    return new MonthBudgetAggregate({
      id: crypto.randomUUID(),
      budgetId,
      date,
      budgetValue,
    });
  }
}
