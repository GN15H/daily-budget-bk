import type { BudgetMemberRole } from "../../../domain/entities/budget-member.ts";

export interface AddBudgetMemberInput {
  budgetId: string;
  newMemberSub: string;
  newMemberRole: BudgetMemberRole;
  memberSub: string;
}
