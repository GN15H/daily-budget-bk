import type { BudgetAggregateProps } from "../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";
import { BudgetMember } from "../../../../../src/modules/budgets/domain/entities/budget-member.ts";

export const budgetWithoutCategoriesTemplate: BudgetAggregateProps = {
  id: "1",
  name: "Budget Name",
  description: "Budget description",
  categories: [],
  members: [new BudgetMember({ sub: "1", role: "OWNER" })],
};

export const categoryInputTemplate = {
  budgetId: "1",
  name: "Category Name",
  description: "Category description",
};
