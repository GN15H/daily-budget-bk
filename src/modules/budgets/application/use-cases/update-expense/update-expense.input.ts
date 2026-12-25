export interface UpdateExpenseInputProps {
  id: string;
  categoryId: string;
  budgetId: string;
  monthBudgetId: string;
  tag: string;
  value: number;
  date: Date;
}

export class UpdateExpenseInput {
  id: string;
  categoryId: string;
  monthBudgetId: string;
  budgetId: string;
  tag: string;
  value: number;
  date: Date;

  constructor({
    id,
    categoryId,
    budgetId,
    tag,
    value,
    date,
    monthBudgetId,
  }: UpdateExpenseInputProps) {
    this.id = id;
    this.categoryId = categoryId;
    this.budgetId = budgetId;
    this.monthBudgetId = monthBudgetId;
    this.tag = tag;
    this.value = value;
    this.date = date;
  }
}
