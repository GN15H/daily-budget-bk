import { MonthBudgetAggregate } from "../../../domain/aggregates/month-budget.aggregate.ts";
import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { RegisterMonthBudgetPort } from "../../ports/input/register-month-budget.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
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
    const budget = await this.budgetRepository.findById(
      input.budgetId,
      input.memberSub,
    );
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);

    const newMonthBudget = MonthBudgetAggregate.create({
      budgetId: input.budgetId,
      budgetValue: input.budgetValue,
      date: input.date,
    });
    await this.monthBudgetRepository.add(newMonthBudget);
    return newMonthBudget.id;
  }
}
