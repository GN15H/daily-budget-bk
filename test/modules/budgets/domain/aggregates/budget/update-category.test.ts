import { expect, test } from "vitest";
import { BudgetAggregate } from "../../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";
import {
  budgetWithoutCategoriesTemplate,
  categoryInputTemplate,
} from "../../test-data/mock-budget.ts";

test.skip("Update of category", () => {
  const testBudget = new BudgetAggregate(budgetWithoutCategoriesTemplate);

  const updatedTestCategory = testBudget.addCategory(categoryInputTemplate);
  updatedTestCategory.name = "Category Name Updated";
  updatedTestCategory.description = "Category description updated";

  const categoriesAmount = testBudget.getCategories().length;

  testBudget.updateCategory({
    id: updatedTestCategory.id,
    name: updatedTestCategory.name,
    description: updatedTestCategory.description,
  });

  //Updating and not creating a new one
  expect(testBudget.getCategories().length).toBe(categoriesAmount);
  //Check successfull update
  expect(testBudget.findCategory(updatedTestCategory.id)).toEqual(
    updatedTestCategory,
  );

  const duplicatedCategory = testBudget.addCategory(categoryInputTemplate);
  duplicatedCategory.name = "Category Name Updated";
  //Check not allow update to duplicate name
  expect(() => {
    testBudget.updateCategory({
      id: duplicatedCategory.id,
      name: duplicatedCategory.name,
      description: duplicatedCategory.description,
    });
  }).toThrow();
});
