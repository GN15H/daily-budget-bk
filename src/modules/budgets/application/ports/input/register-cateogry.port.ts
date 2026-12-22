import type { RegisterCategoryInput } from "../../use-cases/register-category/register-category.input.ts";
import type { BudgetRepositoryPort } from "../output/budget-repository.port.ts";

export abstract class RegisterCategoryPort {
  protected abstract readonly budgetRepository: BudgetRepositoryPort;

  abstract execute(registerCategoryInput: RegisterCategoryInput): Promise<void>;
}
