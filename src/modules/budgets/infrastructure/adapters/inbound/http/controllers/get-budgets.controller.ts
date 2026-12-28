import { type Request, type Response } from "express";
import type { GetBudgetsPort } from "../../../../../application/ports/inbound/get-budgets.port.ts";

export class GetBudgetsController {
  private readonly getBudgets: GetBudgetsPort;
  constructor(getBudgets: GetBudgetsPort) {
    this.getBudgets = getBudgets;
  }

  handle = async (req: Request, res: Response) => {
    const data = await this.getBudgets.execute({ memberSub: req.user!.sub });
    res.send(data);
  };
}
