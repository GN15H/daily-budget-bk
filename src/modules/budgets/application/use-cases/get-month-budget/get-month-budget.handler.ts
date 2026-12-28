import { YearMonth } from "../../../domain/value-objects/year-month.ts";
import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { MonthBudgetNotFoundError } from "../../errors/month-budget-not-found.error.ts";
import { GetMonthBudgetPort } from "../../ports/inbound/get-month-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
import type { GetMonthBudgetInput } from "./get-month-budget.input.ts";
import type { GetMonthBudgetOutput } from "./get-month-budget.output.ts";

export class GetMonthBudgetHandler extends GetMonthBudgetPort {
  private readonly monthBudgetRepository: MonthBudgetRepositoryPort;
  private readonly budgetRepository: BudgetRepositoryPort;
  constructor(
    monthBudgetRepository: MonthBudgetRepositoryPort,
    budgetRepository: BudgetRepositoryPort,
  ) {
    super();
    this.monthBudgetRepository = monthBudgetRepository;
    this.budgetRepository = budgetRepository;
  }

  async execute(input: GetMonthBudgetInput): Promise<GetMonthBudgetOutput> {
    const [budget, monthBudget] = await Promise.all([
      this.budgetRepository.findById(input.budgetId),
      this.monthBudgetRepository.findByBudgetAndDate(
        input.budgetId,
        YearMonth.create(input.year, input.month),
      ),
    ]);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    if (!monthBudget) {
      throw new MonthBudgetNotFoundError();
    }
    return {
      id: monthBudget.id,
      value: monthBudget.budgetValue,
      month: monthBudget.yearMonth.month,
      year: monthBudget.yearMonth.year,
      budgetId: input.budgetId,
    };
  }
}
