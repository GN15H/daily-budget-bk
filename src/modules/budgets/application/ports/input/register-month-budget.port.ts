import type { RegisterMonthBudgetInput } from "../../use-cases/register-month-budget/register-month-budget.input.ts";

export abstract class RegisterMonthBudgetPort {
  abstract execute(
    registerMonthBudget: RegisterMonthBudgetInput,
  ): Promise<string>;
}
