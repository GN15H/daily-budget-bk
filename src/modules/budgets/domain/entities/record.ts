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
}
