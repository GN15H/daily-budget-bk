import { type Request, type Response } from "express";
import type { RegisterBudgetPort } from "../../../../../application/ports/input/register-budget.port.ts";

export class RegisterBudgetController {
  private readonly registerBudget: RegisterBudgetPort;
  constructor(registerBudget: RegisterBudgetPort) {
    this.registerBudget = registerBudget;
  }

  handle = async (req: Request, res: Response) => {
    const budgetId = await this.registerBudget.execute({
      ...(req.body as { name: string; description: string }),
      //TODO: put respective userSub
      creatorSub: "1",
    });
    res.status(201).send({
      budgetId: budgetId,
    });
  };
}
