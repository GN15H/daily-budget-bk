import type { GetBudgetsInput } from "../../use-cases/get-budgets/get-budgets.input.ts";
import type { GetBudgetsOutput } from "../../use-cases/get-budgets/get-budgets.output.ts";

export abstract class GetBudgetsPort {
  abstract execute(input: GetBudgetsInput): Promise<GetBudgetsOutput>;
}
