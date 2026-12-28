import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../../errors/month-budget-not-related.error.ts";
import { GetMonthExpensesPort } from "../../ports/inbound/get-months-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/outbound/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
import type { GetMonthsExpenseInput } from "./get-months-expense.input.ts";
import type { GetMonthsExpenseOutput } from "./get-months-expense.output.ts";

export class GetMonthExpensesHandler extends GetMonthExpensesPort {
  private readonly expenseRepository: ExpenseRepositoryPort;
  private readonly monthsBudgetRepository: MonthBudgetRepositoryPort;
  private readonly budgetRepository: BudgetRepositoryPort;
  constructor(
    expenseRepository: ExpenseRepositoryPort,
    monthsBudgetRepository: MonthBudgetRepositoryPort,
    budgetRepository: BudgetRepositoryPort,
  ) {
    super();
    this.expenseRepository = expenseRepository;
    this.monthsBudgetRepository = monthsBudgetRepository;
    this.budgetRepository = budgetRepository;
  }
  async execute(input: GetMonthsExpenseInput): Promise<GetMonthsExpenseOutput> {
    const [budget, monthBudget] = await Promise.all([
      this.budgetRepository.findById(input.budgetId),
      this.monthsBudgetRepository.findById(input.monthBudgetId),
    ]);
    if (monthBudget == null) {
      throw new MonthBudgetNotFoundError();
    }

    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }

    if (monthBudget.budgetId != budget.id) {
      throw new MonthBudgetNotRelatedError();
    }

    const expenses =
      await this.expenseRepository.getExpenseByMonthBudget(monthBudget);
    return {
      expenses: expenses.map((e) => ({
        id: e.id,
        monthBudgetId: e.monthBudgetId,
        categoryId: e.categoryId,
        tag: e.tag,
        value: e.value,
        date: e.date.toISOString(),
      })),
    };
  }
}
