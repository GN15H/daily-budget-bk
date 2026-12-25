export interface ExpenseAggregateProps {
  id: string;
  categoryId: string;
  monthBudgetId: string;
  tag: string;
  value: number;
  date: Date;
}

export class ExpenseAggregate {
  public readonly id: string;
  public readonly categoryId: string;
  public readonly monthBudgetId: string;
  tag: string;
  value: number;
  date: Date;

  constructor({
    id,
    categoryId,
    tag,
    value,
    date,
    monthBudgetId,
  }: ExpenseAggregateProps) {
    this.id = id;
    this.tag = tag;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
    this.monthBudgetId = monthBudgetId;
  }

  static create({
    value,
    date,
    tag,
    categoryId,
    monthBudgetId,
  }: {
    value: number;
    date: Date;
    categoryId: string;
    tag: string;
    monthBudgetId: string;
  }): ExpenseAggregate {
    return new ExpenseAggregate({
      id: crypto.randomUUID(),
      categoryId: categoryId,
      value: value,
      date: date,
      tag: tag,
      monthBudgetId: monthBudgetId,
    });
  }
}
