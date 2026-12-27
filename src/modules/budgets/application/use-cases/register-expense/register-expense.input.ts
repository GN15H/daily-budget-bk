export interface RegisterExpenseInput {
  budgetId: string;
  monthBudgetId: string;
  categoryId: string;
  value: number;
  date: Date;
  tag: string;
  memberSub: string;
}
