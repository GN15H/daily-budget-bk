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
  public readonly monthBudgetId: string;
  categoryId: string;
  tag: string;
  value: number;
  public readonly date: Date;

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
    if (date > new Date()) {
      throw new Error("Date cannot be greater than today");
    }
    if (tag.length == 0) {
      throw new Error("Tag must not be empty");
    }
    if (value < 0 || Number.isNaN(value)) {
      throw new Error("Value must be a valid positive number");
    }

    return new ExpenseAggregate({
      id: crypto.randomUUID(),
      categoryId: categoryId,
      value: value,
      date: date,
      tag: tag,
      monthBudgetId: monthBudgetId,
    });
  }

  update({
    tag,
    value,
    categoryId,
  }: {
    tag: string;
    value: number;
    categoryId: string;
  }) {
    if (tag.length == 0) {
      throw new Error("Tag must not be empty");
    }
    if (value < 0 || Number.isNaN(value)) {
      throw new Error("Value must be a valid positive number");
    }
    if (categoryId.length == 0) {
      throw new Error("Category must not be empty");
    }
    this.tag = tag;
    this.value = value;
    this.categoryId = categoryId;
  }
}
