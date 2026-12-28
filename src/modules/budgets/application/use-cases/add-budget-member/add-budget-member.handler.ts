import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { AddBudgetMemberPort } from "../../ports/inbound/add-budget-member.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { AddBudgetMemberInput } from "./add-budget-member.input.ts";

export class AddBudgetMemberHandler extends AddBudgetMemberPort {
  private readonly budgetRepository: BudgetRepositoryPort;
  constructor(budgetRepository: BudgetRepositoryPort) {
    super();
    this.budgetRepository = budgetRepository;
  }
  async execute(input: AddBudgetMemberInput): Promise<void> {
    const budget = await this.budgetRepository.findById(input.budgetId);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertIsOwner(input.memberSub);
    budget.addMember({ sub: input.newMemberSub, role: input.newMemberRole });
    await this.budgetRepository.update(budget);
  }
}
