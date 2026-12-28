import { BudgetAggregate } from "../../../domain/aggregates/budget.aggregate.ts";
import { RegisterBudgetPort } from "../../ports/inbound/register-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { RegisterBudgetInput } from "./register-budget.input.ts";

export class RegisterBudgetHandler extends RegisterBudgetPort {
  private readonly budgetRepository: BudgetRepositoryPort;

  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }

  async execute(input: RegisterBudgetInput): Promise<string> {
    const newBudget = BudgetAggregate.create({
      name: input.name,
      description: input.description,
      creatorSub: input.creatorSub,
    });
    await this.budgetRepository.add(newBudget);
    return newBudget.id;
  }
}
