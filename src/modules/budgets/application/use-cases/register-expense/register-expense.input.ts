export class RegisterExpenseInput {
  budgetId: string;
  monthBudgetId: string;
  categoryId: string;
  value: number;
  date: Date;
  tag: string;

  constructor(
    budgetId: string,
    monthBudgetId: string,
    categoryId: string,
    value: number,
    date: Date,
    tag: string,
  ) {
    this.budgetId = budgetId;
    this.monthBudgetId = monthBudgetId;
    this.categoryId = categoryId;
    this.value = value;
    this.date = date;
    this.tag = tag;
  }
}
