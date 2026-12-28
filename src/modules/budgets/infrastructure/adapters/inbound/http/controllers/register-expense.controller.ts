import { type Request, type Response } from "express";
import type { RegisterExpensePort } from "../../../../../application/ports/inbound/register-expense.port.ts";

export class RegisterExpenseController {
  private readonly registerExpense: RegisterExpensePort;
  constructor(registerExpense: RegisterExpensePort) {
    this.registerExpense = registerExpense;
  }

  handle = async (
    req: Request<{
      budgetId: string;
      monthBudgetId: string;
      categoryId: string;
    }>,
    res: Response,
  ) => {
    const expenseId = await this.registerExpense.execute({
      budgetId: req.params.budgetId,
      monthBudgetId: req.params.monthBudgetId,
      categoryId: req.params.categoryId,
      tag: req.body.tag,
      value: req.body.value,
      date: new Date(req.body.year, req.body.month - 1, req.body.day),
      memberSub: req.user!.sub,
    });
    res.status(201).json({
      expenseId: expenseId,
    });
  };
}
