import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { ExpenseNotFoundError } from "../../errors/expense-not-found.error.ts";
import { ExpenseNotRelatedError } from "../../errors/expense-not-related.error.ts";
import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../../errors/month-budget-not-related.error.ts";
import { DeleteExpensePort } from "../../ports/inbound/delete-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/outbound/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
import type { DeleteExpenseInput } from "./delete-expense.input.ts";

export class DeleteExpenseHandler extends DeleteExpensePort {
  private readonly budgetRepository: BudgetRepositoryPort;
  private readonly monthBudgetRepository: MonthBudgetRepositoryPort;
  private readonly expenseRepository: ExpenseRepositoryPort;

  constructor(
    budgetRepository: BudgetRepositoryPort,
    monthBudgetRepository: MonthBudgetRepositoryPort,
    expenseRepository: ExpenseRepositoryPort,
  ) {
    super();
    this.budgetRepository = budgetRepository;
    this.monthBudgetRepository = monthBudgetRepository;
    this.expenseRepository = expenseRepository;
  }
  async execute(input: DeleteExpenseInput): Promise<void> {
    const [budget, monthBudget, expense] = await Promise.all([
      this.budgetRepository.findById(input.budgetId),
      this.monthBudgetRepository.findById(input.monthBudgetId),
      this.expenseRepository.findById(input.expenseId),
    ]);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    if (monthBudget == null) {
      throw new MonthBudgetNotFoundError();
    }
    if (expense == null) {
      throw new ExpenseNotFoundError();
    }

    if (expense.monthBudgetId != monthBudget.id) {
      throw new ExpenseNotRelatedError();
    }
    if (monthBudget.budgetId != budget.id) {
      throw new MonthBudgetNotRelatedError();
    }

    await this.expenseRepository.delete(expense.id);
  }
}
