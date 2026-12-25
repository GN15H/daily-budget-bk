import type { BudgetAggregateProps } from "../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";
import type { CategoryProps } from "../../../../../src/modules/budgets/domain/entities/category.ts";

export const budgetWithoutCategoriesTemplate: BudgetAggregateProps = {
  budgetId: "1",
  name: "Budget Name",
  description: "Budget description",
  categories: [],
};

export const categoryInputTemplate = {
  budgetId: "1",
  name: "Category Name",
  description: "Category description",
};
