export class UpdateCategoryInput {
  id: string;
  budgetId: string;
  name: string;
  description: string;

  constructor(id: string, budgetId: string, name: string, description: string) {
    this.id = id;
    this.budgetId = budgetId;
    this.name = name;
    this.description = description;
  }
}
