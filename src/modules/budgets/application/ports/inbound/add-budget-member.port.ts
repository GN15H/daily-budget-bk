import type { AddBudgetMemberInput } from "../../use-cases/add-budget-member/add-budget-member.input.ts";

export abstract class AddBudgetMemberPort {
  abstract execute(input: AddBudgetMemberInput): Promise<void>;
}
