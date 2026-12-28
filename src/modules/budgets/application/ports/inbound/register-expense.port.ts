import type { RegisterExpenseInput } from "../../use-cases/register-expense/register-expense.input.ts";

export abstract class RegisterExpensePort {
  abstract execute(registerExpenseInput: RegisterExpenseInput): Promise<string>;
}
