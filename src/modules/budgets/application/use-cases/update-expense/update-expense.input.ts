export interface UpdateExpenseInputProps {
  id: string;
  categoryId: string;
  budgetId: string;
  tag: string;
  value: number;
  date: Date;
}

export class UpdateExpenseInput {
  id: string;
  categoryId: string;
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
  }: UpdateExpenseInputProps) {
    this.id = id;
    this.categoryId = categoryId;
    this.budgetId = budgetId;
    this.tag = tag;
    this.value = value;
    this.date = date;
  }
}
