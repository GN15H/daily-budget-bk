import type { RegisterBudgetInput } from "../../use-cases/register-budget/register-budget.input.ts";

export abstract class RegisterBudgetPort {
  abstract execute(input: RegisterBudgetInput): Promise<string>;
}
