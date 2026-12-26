import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { UpdateCategoryPort } from "../../ports/input/update-category.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { UpdateCategoryInput } from "./update-category.input.ts";

export class UpdateCategoryHandler extends UpdateCategoryPort {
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
      throw new BudgetNotFoundError();
    }

    budget.updateCategory({
      id: updateCategoryInput.id,
      name: updateCategoryInput.name,
      description: updateCategoryInput.description,
    });

    await this.budgetRepository.update(budget);
  }
}
