import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { UpdateCategoryPort } from "../../ports/inbound/update-category.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { UpdateCategoryInput } from "./update-category.input.ts";

export class UpdateCategoryHandler extends UpdateCategoryPort {
  private budgetRepository: BudgetRepositoryPort;

  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }

  public async execute(input: UpdateCategoryInput): Promise<void> {
    const budget = await this.budgetRepository.findById(
      input.budgetId,
      input.memberSub,
    );
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    budget.updateCategory({
      id: input.id,
      name: input.name,
      description: input.description,
    });

    await this.budgetRepository.update(budget);
  }
}
