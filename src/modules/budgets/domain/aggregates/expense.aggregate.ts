export interface ExpenseAggregateProps {
  id: string;
  categoryId: string;
  tag: string;
  value: number;
  date: Date;
}

export class ExpenseAggregate {
  public readonly id: string;
  public readonly categoryId: string;
  tag: string;
  value: number;
  date: Date;

  constructor({ id, categoryId, tag, value, date }: ExpenseAggregateProps) {
    this.id = id;
    this.tag = tag;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
  }

  static create({
    value,
    date,
    tag,
    categoryId,
  }: {
    value: number;
    date: Date;
    categoryId: string;
    tag: string;
  }): ExpenseAggregate {
    return new ExpenseAggregate({
      id: crypto.randomUUID(),
      categoryId: categoryId,
      value: value,
      date: date,
      tag: tag,
    });
  }
}
