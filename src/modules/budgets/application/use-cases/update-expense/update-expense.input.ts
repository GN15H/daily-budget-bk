export interface UpdateExpenseInputProps {
  id: string;
  categoryId: string;
  budgetId: string;
  monthBudgetId: string;
  tag: string;
  value: number;
}

export class UpdateExpenseInput {
  id: string;
  categoryId: string;
  monthBudgetId: string;
  budgetId: string;
  tag: string;
  value: number;

  constructor({
    id,
    categoryId,
    budgetId,
    tag,
    value,
    monthBudgetId,
  }: UpdateExpenseInputProps) {
    this.id = id;
    this.categoryId = categoryId;
    this.budgetId = budgetId;
    this.monthBudgetId = monthBudgetId;
    this.tag = tag;
    this.value = value;
  }
}
