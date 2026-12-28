import { ExpenseAggregate } from "../../../domain/aggregates/expense.aggregate.ts";
import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { CategoryNotFoundError } from "../../errors/category-not-found.error.ts";
import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../../errors/month-budget-not-related.error.ts";
import { RegisterExpensePort } from "../../ports/inbound/register-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/outbound/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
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

  async execute(input: RegisterExpenseInput): Promise<string> {
    const [monthBudget, budget] = await Promise.all([
      this.monthBudgetRepository.findById(input.monthBudgetId),
      this.budgetRepository.findById(input.budgetId, input.memberSub),
    ]);
    if (monthBudget == null) {
      throw new MonthBudgetNotFoundError();
    }
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    if (monthBudget.budgetId != budget.id) {
      throw new MonthBudgetNotRelatedError();
    }

    const relatedCategory =
      budget.getCategories().find((c) => c.id == input.categoryId) ?? null;

    if (relatedCategory == null) {
      throw new CategoryNotFoundError();
    }
    const newExpense = ExpenseAggregate.create({
      categoryId: input.categoryId,
      monthBudget: monthBudget,
      value: input.value,
      tag: input.tag,
      date: input.date,
    });
    await this.expenseRepository.add(newExpense);
    return newExpense.id;
  }
}
