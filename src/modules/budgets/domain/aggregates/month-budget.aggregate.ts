export interface MonthBudgetAggregateProps {
  id: string;
  budgetId: string;
  date: Date;
  budgetValue: number;
}

export class MonthBudgetAggregate {
  id: string;
  budgetId: string;
  date: Date;
  budgetValue: number;

  constructor({
    id: monthBudgetId,
    budgetId,
    date,
    budgetValue,
  }: MonthBudgetAggregateProps) {
    this.id = monthBudgetId;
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
    if (budgetValue <= 0) {
      throw new Error("Budget value must be positive");
    }
    return new MonthBudgetAggregate({
      id: crypto.randomUUID(),
      budgetId,
      date,
      budgetValue,
    });
  }

  udpate(budgetValue: number) {
    if (budgetValue <= 0) {
      throw new Error("Budget value must be positive");
    }
    this.budgetValue = budgetValue;
  }
}
