import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { CategoryNotFoundError } from "../../errors/category-not-found.error.ts";
import { ExpenseNotFoundError } from "../../errors/expense-not-found.error.ts";
import { ExpenseNotRelatedError } from "../../errors/expense-not-related.error.ts";
import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../../errors/month-budget-not-related.error.ts";
import { UpdateExpensePort } from "../../ports/inbound/update-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/outbound/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
import type { UpdateExpenseInput } from "./update-expense.input.ts";

export class UpdateExpenseHandler extends UpdateExpensePort {
  private monthBudgetRepository: MonthBudgetRepositoryPort;
  private budgetRepository: BudgetRepositoryPort;
  private expenseRepository: ExpenseRepositoryPort;

  constructor(
    monthBudgetRepository: MonthBudgetRepositoryPort,
    budgetRepository: BudgetRepositoryPort,
    expenseRepository: ExpenseRepositoryPort,
  ) {
    super();
    this.monthBudgetRepository = monthBudgetRepository;
    this.budgetRepository = budgetRepository;
    this.expenseRepository = expenseRepository;
  }

  async execute(input: UpdateExpenseInput): Promise<void> {
    const [expenseToUpdate, monthBudget, budget] = await Promise.all([
      this.expenseRepository.findById(input.id),
      this.monthBudgetRepository.findById(input.monthBudgetId),
      this.budgetRepository.findById(input.budgetId, input.memberSub),
    ]);

    if (expenseToUpdate == null) {
      throw new ExpenseNotFoundError();
    }
    if (monthBudget == null) {
      throw new MonthBudgetNotFoundError();
    }
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    if (expenseToUpdate.monthBudgetId != monthBudget.id) {
      throw new ExpenseNotRelatedError();
    }
    if (monthBudget.budgetId != budget.id) {
      throw new MonthBudgetNotRelatedError();
    }

    const relatedCategory =
      budget.getCategories().find((c) => c.id == input.categoryId) ?? null;
    if (relatedCategory == null) {
      throw new CategoryNotFoundError();
    }

    expenseToUpdate.update({
      tag: input.tag,
      value: input.value,
      categoryId: input.categoryId,
    });

    await this.expenseRepository.update(expenseToUpdate);
  }
}
