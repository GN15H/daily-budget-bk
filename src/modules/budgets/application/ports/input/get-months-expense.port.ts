import type { GetMonthsExpenseInput } from "../../use-cases/get-months-expenses/get-months-expense.input.ts";
import type { GetMonthsExpenseOutput } from "../../use-cases/get-months-expenses/get-months-expense.output.ts";

export abstract class GetMonthsExpensePort {
  abstract execute(
    input: GetMonthsExpenseInput,
  ): Promise<GetMonthsExpenseOutput>;
}
