import { RegisterCategoryPort } from "../../ports/input/register-cateogry.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { RegisterCategoryInput } from "./register-category.input.ts";

export class RegisterCategoryHandler extends RegisterCategoryPort {
  protected budgetRepository: BudgetRepositoryPort;

  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }

  public async execute(
    registerCategoryInput: RegisterCategoryInput,
  ): Promise<void> {
    const budget = await this.budgetRepository.findById(
      registerCategoryInput.budgetId,
    );
    if (budget == null) {
      throw new Error("Budget does not exist");
    }

    budget.registerCategory(registerCategoryInput);

    await this.budgetRepository.save(budget);
  }
}
