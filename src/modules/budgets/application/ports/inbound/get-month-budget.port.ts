import type { GetMonthBudgetInput } from "../../use-cases/get-month-budget/get-month-budget.input.ts";
import type { GetMonthBudgetOutput } from "../../use-cases/get-month-budget/get-month-budget.output.ts";

export abstract class GetMonthBudgetPort {
  abstract execute(input: GetMonthBudgetInput): Promise<GetMonthBudgetOutput>;
}
