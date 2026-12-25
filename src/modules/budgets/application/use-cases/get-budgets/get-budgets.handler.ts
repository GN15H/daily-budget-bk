import { GetBudgetsPort } from "../../ports/input/get-budgets.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { GetBudgetsOutput } from "./get-budgets.output.ts";

export class GetBudgetsHandler extends GetBudgetsPort {
  private readonly budgetsRepository: BudgetRepositoryPort;
  constructor(budgetsRepository: BudgetRepositoryPort) {
    super();
    this.budgetsRepository = budgetsRepository;
  }
  async execute(): Promise<GetBudgetsOutput> {
    const budgets = await this.budgetsRepository.getAll();
    return {
      budgets: budgets.map((b) => ({
        id: b.id,
        name: b.name,
        description: b.description,
      })),
    };
  }
}
