import { type Request, type Response } from "express";
import type { DeleteExpensePort } from "../../../../../application/ports/inbound/delete-expense.port.ts";

export class DeleteExpenseController {
  private readonly deleteExpense: DeleteExpensePort;
  constructor(deleteExpense: DeleteExpensePort) {
    this.deleteExpense = deleteExpense;
  }

  handle = async (
    req: Request<{
      budgetId: string;
      expenseId: string;
    }>,
    res: Response,
  ) => {
    await this.deleteExpense.execute({
      expenseId: req.params.expenseId,
      budgetId: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.status(204).send();
  };
}
