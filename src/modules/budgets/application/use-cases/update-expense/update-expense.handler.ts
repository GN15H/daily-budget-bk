import { UpdateExpensePort } from "../../ports/input/update-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/output/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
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
    const expenseToUpdate = await this.expenseRepository.findById(input.id);
    if (expenseToUpdate == null) {
      throw new Error("Expense to update does not exist");
    }

    const monthBudget = await this.monthBudgetRepository.findById(
      input.monthBudgetId,
    );
    if (monthBudget == null) {
      throw new Error("Month budget not defined yet");
    }

    const budget = await this.budgetRepository.findById(input.budgetId);
    if (!budget) {
      throw new Error("Budget does not exist");
    }
    if (expenseToUpdate.monthBudgetId != monthBudget.id) {
      throw new Error("Expense does not belong to month budget");
    }
    if (monthBudget.budgetId != budget.id) {
      throw new Error("Month budget does not belong to budget");
    }

    const relatedCategory =
      budget.getCategories().find((c) => c.id == input.categoryId) ?? null;
    if (relatedCategory == null) {
      throw new Error("Category does not exist");
    }

    expenseToUpdate.update({
      tag: input.tag,
      value: input.value,
      categoryId: input.categoryId,
    });

    await this.expenseRepository.update(expenseToUpdate);
  }
}
