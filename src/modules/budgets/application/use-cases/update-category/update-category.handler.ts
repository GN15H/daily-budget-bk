import { UpdateCategoryPort } from "../../ports/input/update-category.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { UpdateCategoryInput } from "./update-category.input.ts";

export class RegisterCategoryHandler extends UpdateCategoryPort {
  private budgetRepository: BudgetRepositoryPort;

  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }

  public async execute(
    updateCategoryInput: UpdateCategoryInput,
  ): Promise<void> {
    const budget = await this.budgetRepository.findById(
      updateCategoryInput.budgetId,
    );
    if (budget == null) {
      throw new Error("Budget does not exist");
    }

    budget.updateCategory({
      id: updateCategoryInput.id,
      name: updateCategoryInput.name,
      description: updateCategoryInput.description,
      budgetId: updateCategoryInput.id,
    });

    await this.budgetRepository.save(budget);
  }
}
