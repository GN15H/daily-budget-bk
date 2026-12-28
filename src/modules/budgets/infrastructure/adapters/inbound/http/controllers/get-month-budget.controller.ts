import { type Request, type Response } from "express";
import type { GetMonthBudgetPort } from "../../../../../application/ports/inbound/get-month-budget.port.ts";

export class GetMonthBudgetController {
  private readonly getMonthBudget: GetMonthBudgetPort;
  constructor(getMonthBudget: GetMonthBudgetPort) {
    this.getMonthBudget = getMonthBudget;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    console.log(req.query.year, req.query.month);
    const data = await this.getMonthBudget.execute({
      budgetId: req.params.budgetId,
      year: Number(req.query.year!),
      month: Number(req.query.month!),
      memberSub: req.user!.sub,
    });
    res.send(data);
  };
}
