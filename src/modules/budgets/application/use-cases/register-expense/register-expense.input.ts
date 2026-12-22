export class RegisterExpenseInput {
  budgetId: string;
  categoryId: string;
  value: number;
  date: Date;

  constructor(budgetId: string, categoryId: string, value: number, date: Date) {
    this.budgetId = budgetId;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
  }
}
