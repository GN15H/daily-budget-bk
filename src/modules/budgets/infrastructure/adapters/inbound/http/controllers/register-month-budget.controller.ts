import { type Request, type Response } from "express";
import type { RegisterMonthBudgetPort } from "../../../../../application/ports/inbound/register-month-budget.port.ts";

export class RegisterMonthBudgetController {
  private readonly registerMonthBudget: RegisterMonthBudgetPort;
  constructor(registerMonthBudget: RegisterMonthBudgetPort) {
    this.registerMonthBudget = registerMonthBudget;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    const budgetId = await this.registerMonthBudget.execute({
      budgetValue: req.body.budgetValue,
      date: new Date(req.body.year, req.body.month - 1, 10),
      budgetId: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.send({
      budgetId: budgetId,
    });
  };
}
