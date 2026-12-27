export interface UpdateExpenseInput {
  id: string;
  categoryId: string;
  monthBudgetId: string;
  budgetId: string;
  tag: string;
  value: number;
  memberSub: string;
}
