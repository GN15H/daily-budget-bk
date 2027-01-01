import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { GetBudgetPort } from "../../ports/inbound/get-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { GetBudgetInput } from "./get-budget.input.ts";
import type { GetBudgetOutput } from "./get-budget.output.ts";

export class GetBudgetHandler extends GetBudgetPort {
  private readonly budgetsRepository: BudgetRepositoryPort;
  constructor(budgetsRepository: BudgetRepositoryPort) {
    super();
    this.budgetsRepository = budgetsRepository;
  }
  async execute(input: GetBudgetInput): Promise<GetBudgetOutput> {
    const budget = await this.budgetsRepository.findById(input.id);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    return {
      id: budget.id,
      name: budget.name,
      description: budget.description,
      categories: budget.getCategories().map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
      })),
      budgetMembers: budget.members.map((m) => ({
        sub: m.sub,
        role: m.role,
      })),
    };
  }
}
