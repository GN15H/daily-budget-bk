import { type Request, type Response } from "express";
import type { UpdateExpensePort } from "../../../../../application/ports/inbound/update-expense.port.ts";

export class UpdateExpenseController {
  private readonly updateExpense: UpdateExpensePort;
  constructor(updateExpense: UpdateExpensePort) {
    this.updateExpense = updateExpense;
  }

  handle = async (
    req: Request<{
      budgetId: string;
      monthBudgetId: string;
      expenseId: string;
    }>,
    res: Response,
  ) => {
    await this.updateExpense.execute({
      id: req.params.expenseId,
      monthBudgetId: req.params.monthBudgetId,
      budgetId: req.params.budgetId,
      tag: req.body.tag,
      value: req.body.value,
      categoryId: req.body.categoryId,
      memberSub: req.user!.sub,
    });
    res.status(204).send();
  };
}
