export interface CreateExpenseCommand {
  id: string;
  budgetId: string;
  monthBudgetId: string;
  categoryId: string;
  tag: string;
  value: number;
  date: Date;
}

export interface UpdateExpenseCommand {
  id: string;
  tag?: string;
  value?: number;
  categoryId?: string;
}

export abstract class ExpenseRepositoryPort {
  abstract registerExpense(expense: CreateExpenseCommand): Promise<void>;
  abstract deleteExpense(epxenseId: string): Promise<void>;
  abstract updateExpense(expense: UpdateExpenseCommand): Promise<void>;
}
