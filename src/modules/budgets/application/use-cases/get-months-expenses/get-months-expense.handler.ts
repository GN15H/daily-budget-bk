import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { GetMonthExpensesPort as GetMonthExpensesPort } from "../../ports/input/get-months-expense.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/output/expense-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
import type { GetMonthsExpenseInput } from "./get-months-expense.input.ts";
import type { GetMonthsExpenseOutput } from "./get-months-expense.output.ts";

export class GetMonthExpensesHandler extends GetMonthExpensesPort {
  private readonly expenseRepository: ExpenseRepositoryPort;
  private readonly monthsBudgetRepository: MonthBudgetRepositoryPort;
  constructor(
    expenseRepository: ExpenseRepositoryPort,
    monthsBudgetRepository: MonthBudgetRepositoryPort,
  ) {
    super();
    this.expenseRepository = expenseRepository;
    this.monthsBudgetRepository = monthsBudgetRepository;
  }
  async execute(input: GetMonthsExpenseInput): Promise<GetMonthsExpenseOutput> {
    const monthBudget = await this.monthsBudgetRepository.findById(
      input.monthBudgetId,
    );
    if (monthBudget == null) {
      throw new MonthBudgetNotFoundError();
    }
    const expenses =
      await this.expenseRepository.getExpenseByMonthBudget(monthBudget);
    return {
      expenses: expenses,
    };
  }
}
