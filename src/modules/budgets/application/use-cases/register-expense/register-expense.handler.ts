import { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";
import { RegisterExpensePort } from "../../ports/input/register-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/output/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
import type { RegisterExpenseInput } from "./register-expense.input.ts";

export class RegisterExpenseHandler extends RegisterExpensePort {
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

  async execute(input: RegisterExpenseInput): Promise<void> {
    const monthBudget = await this.monthBudgetRepository.findById(
      input.monthBudgetId,
    );
    if (monthBudget == null) {
      throw new Error("Month budget not defined yet");
    }

    const budget = await this.budgetRepository.findById(input.budgetId);

    const relatedCategory =
      budget?.getCategories().find((c) => c.id == input.categoryId) ?? null;

    if (relatedCategory == null) {
      throw new Error("Category does not exist");
    }

    await this.expenseRepository.add(
      ExpenseAggregate.create({
        categoryId: input.categoryId,
        monthBudgetId: monthBudget.id,
        value: input.value,
        tag: input.tag,
        date: input.date,
      }),
    );
  }
}
