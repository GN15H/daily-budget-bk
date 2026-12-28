import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { RegisterCategoryPort } from "../../ports/inbound/register-category.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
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
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    const addedCategory = budget.addCategory({
      name: input.name,
      description: input.description,
    });

    await this.budgetRepository.update(budget);

    return addedCategory.id;
  }
}
