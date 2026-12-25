import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import { RegisterMonthBudgetPort } from "../../ports/input/register-month-budget.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
import type { RegisterMonthBudgetInput } from "./register-month-budget.input.ts";

export class RegisterMonthBudgetHandler extends RegisterMonthBudgetPort {
  private monthBudgetRepository: MonthBudgetRepositoryPort;

  constructor(monthBudgetRepository: MonthBudgetRepositoryPort) {
    super();
    this.monthBudgetRepository = monthBudgetRepository;
  }

  async execute(registerMonthBudget: RegisterMonthBudgetInput): Promise<void> {
    await this.monthBudgetRepository.create(
      MonthBudgetAggregate.create({
        budgetId: registerMonthBudget.budgetId,
        budgetValue: registerMonthBudget.budgetValue,
        date: registerMonthBudget.date,
      }),
    );
  }
}
