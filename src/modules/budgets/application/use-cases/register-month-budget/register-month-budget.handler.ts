import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import { YearMonth } from "../../../domain/value-objects/year-month.ts";
import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { MonthBudgetDuplicateError } from "../../errors/month-budget-duplicate.error.ts";
import { RegisterMonthBudgetPort } from "../../ports/inbound/register-month-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/outbound/month-budget-repository.port.ts";
import type { RegisterMonthBudgetInput } from "./register-month-budget.input.ts";

export class RegisterMonthBudgetHandler extends RegisterMonthBudgetPort {
  private monthBudgetRepository: MonthBudgetRepositoryPort;
  private budgetRepository: BudgetRepositoryPort;

  constructor(
    monthBudgetRepository: MonthBudgetRepositoryPort,
    budgetRepository: BudgetRepositoryPort,
  ) {
    super();
    this.monthBudgetRepository = monthBudgetRepository;
    this.budgetRepository = budgetRepository;
  }

  async execute(input: RegisterMonthBudgetInput): Promise<string> {
    const [budget, existentMonthBudget] = await Promise.all([
      this.budgetRepository.findById(input.budgetId),
      this.monthBudgetRepository.findByBudgetAndDate(
        input.budgetId,
        YearMonth.create(input.year, input.month),
      ),
    ]);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);
    if (existentMonthBudget != null) {
      throw new MonthBudgetDuplicateError();
    }

    const newMonthBudget = MonthBudgetAggregate.create({
      budgetId: input.budgetId,
      budgetValue: input.budgetValue,
      yearMonth: YearMonth.create(input.year, input.month),
    });
    await this.monthBudgetRepository.add(newMonthBudget);
    return newMonthBudget.id;
  }
}
