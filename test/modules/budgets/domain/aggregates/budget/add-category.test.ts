import { expect, test } from "vitest";
import { BudgetAggregate } from "../../../../../../src/modules/budgets/domain/aggregates/budget.aggregate.ts";

test("Addition of category to budget", () => {
  const budget = new BudgetAggregate({
    id: "1",
    name: "name",
    description: "des",
    categories: [],
    members: [],
  });

  const testCategory = {
    name: "name",
    description: "descri",
  };

  budget.addCategory({ ...testCategory });

  //Check wether category is successfully added
  expect({
    name: budget.findCategory(testCategory.name)?.name,
    description: budget.findCategory(testCategory.name)?.description,
  }).toEqual(testCategory);

  //Check if it does not allow duplicate categories
  expect(() => budget.addCategory({ ...testCategory })).toThrow();
});
