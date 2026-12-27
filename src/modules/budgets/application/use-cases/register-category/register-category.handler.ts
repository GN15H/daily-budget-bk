import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { RegisterCategoryPort } from "../../ports/input/register-category.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { RegisterCategoryInput } from "./register-category.input.ts";

export class RegisterCategoryHandler extends RegisterCategoryPort {
  protected budgetRepository: BudgetRepositoryPort;

  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }

  public async execute(input: RegisterCategoryInput): Promise<string> {
    const budget = await this.budgetRepository.findById(
      input.budgetId,
      input.memberSub,
    );
    if (budget == null) {
      throw new BudgetNotFoundError();
    }

    const addedCategory = budget.addCategory(input);

    await this.budgetRepository.update(budget);

    return addedCategory.id;
  }
}
