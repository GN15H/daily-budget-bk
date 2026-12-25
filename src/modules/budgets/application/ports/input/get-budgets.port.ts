import type { GetBudgetsOutput } from "../../use-cases/get-budgets/get-budgets.output.ts";

export abstract class GetBudgetsPort {
  abstract execute(): Promise<GetBudgetsOutput>;
}
