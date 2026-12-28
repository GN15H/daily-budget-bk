import { expect, test } from "vitest";
import { BudgetAggregate } from "../../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";
import {
  budgetWithoutCategoriesTemplate,
  categoryInputTemplate,
} from "../../test-data/mock-budget.ts";
import { Category } from "../../../../../../src/modules/budgets/domain/entities/category.ts";

test("Update of category", () => {
  const testBudget = new BudgetAggregate(budgetWithoutCategoriesTemplate);

  const addedCategory = testBudget.addCategory({
    ...categoryInputTemplate,
  });
  const categoriesAmount = testBudget.getCategories().length;
  const updatedCategory = new Category({
    id: addedCategory.id,
    name: addedCategory.name + "updated",
    description: addedCategory.description + "updated",
    budgetId: addedCategory.budgetId,
  });

  testBudget.updateCategory({
    id: updatedCategory.id,
    name: updatedCategory.name,
    description: updatedCategory.description,
  });

  //Updating and not creating a new one
  expect(testBudget.getCategories().length).toBe(categoriesAmount);
  //Check successfull update
  expect(testBudget.findCategory(updatedCategory.id)).toEqual(updatedCategory);

  const toBeDuplicatedCategory = testBudget.addCategory({
    ...categoryInputTemplate,
  });
  const duplicatedCategory = new Category({
    id: toBeDuplicatedCategory.id,
    name: categoryInputTemplate.name + "updated",
    description: toBeDuplicatedCategory.description,
    budgetId: toBeDuplicatedCategory.budgetId,
  });
  //Check not allow update to duplicate name
  expect(() => {
    testBudget.updateCategory({
      id: duplicatedCategory.id,
      name: duplicatedCategory.name,
      description: duplicatedCategory.description,
    });
  }).toThrow();
});
