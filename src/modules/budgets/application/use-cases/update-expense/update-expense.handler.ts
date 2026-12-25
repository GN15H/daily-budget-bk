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

  async execute(updateExpenseInput: UpdateExpenseInput): Promise<void> {
    const monthBudget = await this.monthBudgetRepository.findById(
      updateExpenseInput.monthBudgetId,
    );
    if (monthBudget == null) {
      throw new Error("Month budget not defined yet");
    }

    const budget = await this.budgetRepository.findById(
      updateExpenseInput.budgetId,
    );

    const relatedCategory =
      budget
        ?.getCategories()
        .find((c) => c.id == updateExpenseInput.categoryId) ?? null;

    if (relatedCategory == null) {
      throw new Error("Category does not exist");
    }

    await this.expenseRepository.updateExpense({
      id: updateExpenseInput.id,
      tag: updateExpenseInput.tag,
      value: updateExpenseInput.value,
    });
  }
}
