import { type Request, type Response } from "express";
import type { RegisterBudgetPort } from "../../../../../application/ports/inbound/register-budget.port.ts";

export class RegisterBudgetController {
  private readonly registerBudget: RegisterBudgetPort;
  constructor(registerBudget: RegisterBudgetPort) {
    this.registerBudget = registerBudget;
  }

  handle = async (req: Request, res: Response) => {
    const budgetId = await this.registerBudget.execute({
      ...(req.body as { name: string; description: string }),
      creatorSub: req.user!.sub,
    });
    res.status(201).send({
      budgetId: budgetId,
    });
  };
}
