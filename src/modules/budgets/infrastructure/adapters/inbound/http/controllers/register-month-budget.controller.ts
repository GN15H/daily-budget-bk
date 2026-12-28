import { type Request, type Response } from "express";
import type { RegisterMonthBudgetPort } from "../../../../../application/ports/inbound/register-month-budget.port.ts";

export class RegisterMonthBudgetController {
  private readonly registerMonthBudget: RegisterMonthBudgetPort;
  constructor(registerMonthBudget: RegisterMonthBudgetPort) {
    this.registerMonthBudget = registerMonthBudget;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    const budgetId = await this.registerMonthBudget.execute({
      budgetValue: req.body.value,
      year: req.body.year,
      month: req.body.month,
      budgetId: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.status(201).send({
      monthBudgetId: budgetId,
    });
  };
}
