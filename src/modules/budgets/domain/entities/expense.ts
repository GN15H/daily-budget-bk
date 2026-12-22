export class Expense {
  public readonly id: string;
  public readonly categoryId: string;
  value: number;
  date: Date;

  constructor(id: string, categoryId: string, value: number, date: Date) {
    this.id = id;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
  }

  static create({
    value,
    date,
    categoryId,
  }: {
    value: number;
    date: Date;
    categoryId: string;
  }): Expense {
    return new Expense(crypto.randomUUID(), categoryId, value, date);
  }
}
