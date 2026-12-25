export interface ExpenseProps {
  id: string;
  categoryId: string;
  tag: string;
  value: number;
  date: Date;
}

export class Expense {
  public readonly id: string;
  public readonly categoryId: string;
  tag: string;
  value: number;
  date: Date;

  constructor({ id, categoryId, tag, value, date }: ExpenseProps) {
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
  }): Expense {
    return new Expense({ id: crypto.randomUUID(), categoryId: categoryId, value: value, date: date, tag: tag });
  }
}
