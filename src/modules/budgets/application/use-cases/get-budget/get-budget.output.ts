import type { BudgetMemberRole } from "../../../domain/entities/budget-member.ts";

export interface GetBudgetOutput {
  id: string;
  name: string;
  description: string;
  categories: { id: string; name: string; description: string }[];
  budgetMembers: {
    sub: string;
    // name: string;
    // email: string;
    role: BudgetMemberRole;
  }[];
}
