import { type Request, type Response } from "express";
import type { GetMonthExpensesPort } from "../../../../../application/ports/inbound/get-months-expense.port.ts";

export class GetMonthExpensesController {
  private readonly getMonthExpenses: GetMonthExpensesPort;
  constructor(getMonthExpenses: GetMonthExpensesPort) {
    this.getMonthExpenses = getMonthExpenses;
  }

  handle = async (req: Request<{ monthBudgetId: string }>, res: Response) => {
    const data = await this.getMonthExpenses.execute({
      monthBudgetId: req.params.monthBudgetId,
    });
    res.send({
      expenses: data.expenses,
    });
  };
}
