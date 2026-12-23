export class RegisterExpenseInput {
  budgetId: string;
  categoryId: string;
  value: number;
  date: Date;
  tag: string;

  constructor(budgetId: string, categoryId: string, value: number, date: Date, tag: string) {
    this.budgetId = budgetId;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
    this.tag = tag;
  }
}
