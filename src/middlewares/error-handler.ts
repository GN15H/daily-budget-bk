import { type Request, type Response, type NextFunction } from "express";
import { BudgetNotFoundError } from "../modules/budgets/application/errors/budget-not-found.error.ts";
import { CategoryNotFoundError } from "../modules/budgets/application/errors/category-not-related.error.ts";
import { ExpenseNotFoundError } from "../modules/budgets/application/errors/expense-not-found.error.ts";
import { ExpenseNotRelatedError } from "../modules/budgets/application/errors/expense-not-related.error.ts";
import { MonthBudgetNotFoundError } from "../modules/budgets/application/errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../modules/budgets/application/errors/month-budget-not-related.error.ts";

export function errorHandler(
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }
  // console.error(err.stack);
  applicationErrorHandler(err, res);
}

function applicationErrorHandler(err: Error, res: Response) {
  if (err instanceof BudgetNotFoundError) {
    res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof CategoryNotFoundError) {
    res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseNotFoundError) {
    res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseNotRelatedError) {
    res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof MonthBudgetNotFoundError) {
    res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof MonthBudgetNotRelatedError) {
    res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  res.status(500).send("Something went wrong");
}
