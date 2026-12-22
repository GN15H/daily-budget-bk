export class RegisterMonthBudgetInput {
  budgetValue: number;
  date: Date;
  budgetId: string;

  constructor(budgetId: string, budgetValue: number, date: Date) {
    this.budgetValue = budgetValue;
    this.date = date;
    this.budgetId = budgetId;
  }
}
