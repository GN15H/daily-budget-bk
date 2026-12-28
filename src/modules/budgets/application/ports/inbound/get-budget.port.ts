import type { GetBudgetInput } from "../../use-cases/get-budget/get-budget.input.ts";
import type { GetBudgetOutput } from "../../use-cases/get-budget/get-budget.output.ts";

export abstract class GetBudgetPort {
  abstract execute(input: GetBudgetInput): Promise<GetBudgetOutput>;
}
