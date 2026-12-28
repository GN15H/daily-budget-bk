import { type Request, type Response } from "express";
import type { GetBudgetPort } from "../../../../../application/ports/inbound/get-budget.port.ts";

export class GetBudgetController {
  private readonly getBudget: GetBudgetPort;
  constructor(getBudget: GetBudgetPort) {
    this.getBudget = getBudget;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    const data = await this.getBudget.execute({
      id: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.send(data);
  };
}
