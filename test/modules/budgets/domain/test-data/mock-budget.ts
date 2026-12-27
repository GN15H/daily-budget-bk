import type { BudgetAggregateProps } from "../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";

export const budgetWithoutCategoriesTemplate: BudgetAggregateProps = {
  id: "1",
  name: "Budget Name",
  description: "Budget description",
  categories: [],
  members: [],
};

export const categoryInputTemplate = {
  budgetId: "1",
  name: "Category Name",
  description: "Category description",
};
