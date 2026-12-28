export interface GetMonthsExpenseOutput {
  expenses: {
    id: string;
    monthBudgetId: string;
    categoryId: string;
    tag: string;
    value: number;
    date: string;
  }[];
}
