import type { BudgetMemberRole } from "../../../domain/entities/budget-member.ts";
import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { GetBudgetPort } from "../../ports/inbound/get-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { UserProfileReaderPort } from "../../ports/outbound/user-profile-reader.port.ts";
import type { GetBudgetInput } from "./get-budget.input.ts";
import type { GetBudgetOutput } from "./get-budget.output.ts";

export class GetBudgetHandler extends GetBudgetPort {
  private readonly budgetsRepository: BudgetRepositoryPort;
  private readonly userProfileReader: UserProfileReaderPort;
  constructor(
    budgetsRepository: BudgetRepositoryPort,
    userProfileReader: UserProfileReaderPort,
  ) {
    super();
    this.budgetsRepository = budgetsRepository;
    this.userProfileReader = userProfileReader;
  }
  async execute(input: GetBudgetInput): Promise<GetBudgetOutput> {
    const budget = await this.budgetsRepository.findById(input.id);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    const users = await this.userProfileReader.findBySubs(
      budget.members.map((m) => m.sub),
    );
    const membersData: {
      sub: string;
      name?: string;
      email?: string;
      role: BudgetMemberRole;
    }[] = budget.members.map((m) => {
      const user = users.find((u) => u.sub == m.sub);
      return {
        sub: m.sub,
        role: m.role,
        ...(user?.name !== undefined && { name: user.name }),
        ...(user?.email !== undefined && { email: user.email }),
      };
    });
    return {
      id: budget.id,
      name: budget.name,
      description: budget.description,
      categories: budget.getCategories().map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
      })),
      budgetMembers: membersData,
    };
  }
}
