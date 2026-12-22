export class RegisterCategoryInput {
  name: string;
  description: string;
  budgetId: string;

  constructor(name: string, description: string, budgetId: string) {
    this.name = name;
    this.description = description;
    this.budgetId = budgetId;
  }
}
