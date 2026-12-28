import { type Request, type Response } from "express";
import type { GetMonthExpensesPort } from "../../../../../application/ports/inbound/get-months-expense.port.ts";

export class GetMonthExpensesController {
  private readonly getMonthExpenses: GetMonthExpensesPort;
  constructor(getMonthExpenses: GetMonthExpensesPort) {
    this.getMonthExpenses = getMonthExpenses;
  }

  handle = async (
    req: Request<{ budgetId: string; monthBudgetId: string }>,
    res: Response,
  ) => {
    const data = await this.getMonthExpenses.execute({
      monthBudgetId: req.params.monthBudgetId,
      budgetId: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.send({
      expenses: data.expenses.map((m) => ({
        id: m.id,
        monthBudgetId: m.monthBudgetId,
        categoryId: m.categoryId,
        tag: m.tag,
        value: m.value,
        date: m.date.toISOString(),
      })),
    });
  };
}
