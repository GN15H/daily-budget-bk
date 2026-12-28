import { GetBudgetsPort } from "../../ports/inbound/get-budgets.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { GetBudgetsInput } from "./get-budgets.input.ts";
import type { GetBudgetsOutput } from "./get-budgets.output.ts";

export class GetBudgetsHandler extends GetBudgetsPort {
  private readonly budgetsRepository: BudgetRepositoryPort;
  constructor(budgetsRepository: BudgetRepositoryPort) {
    super();
    this.budgetsRepository = budgetsRepository;
  }
  async execute(input: GetBudgetsInput): Promise<GetBudgetsOutput> {
    const budgets = await this.budgetsRepository.getAll(input.memberSub);
    return {
      budgets: budgets.map((b) => ({
        id: b.id,
        name: b.name,
        description: b.description,
      })),
    };
  }
}
