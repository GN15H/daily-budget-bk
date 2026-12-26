import { type Request, type Response, type NextFunction } from "express";
import { BudgetNotFoundError } from "../modules/budgets/application/errors/budget-not-found.error.ts";
import { CategoryNotFoundError } from "../modules/budgets/application/errors/category-not-related.error.ts";
import { ExpenseNotFoundError } from "../modules/budgets/application/errors/expense-not-found.error.ts";
import { ExpenseNotRelatedError } from "../modules/budgets/application/errors/expense-not-related.error.ts";
import { MonthBudgetNotFoundError } from "../modules/budgets/application/errors/month-budget-not-found.error.ts";
import { MonthBudgetNotRelatedError } from "../modules/budgets/application/errors/month-budget-not-related.error.ts";
import { CategoryBudgetIdError } from "../modules/budgets/domain/errors/category-budget-id.error.ts";
import { CategoryNameDuplicateError } from "../modules/budgets/domain/errors/category-name-duplicate.error.ts";
import { CategoryNameError } from "../modules/budgets/domain/errors/category-name.error.ts";
import { CategoryNotRelatedError } from "../modules/budgets/domain/errors/category-not-related.error.ts";
import { ExpenseCategoryIdError } from "../modules/budgets/domain/errors/expense-category-id.error.ts";
import { ExpenseDateError } from "../modules/budgets/domain/errors/expense-date.error.ts";
import { ExpenseTagError } from "../modules/budgets/domain/errors/expense-tag.error.ts";
import { ExpenseValueError } from "../modules/budgets/domain/errors/expense-value.error.ts";
import { MonthBudgetValueError } from "../modules/budgets/domain/errors/month-budget-value.error.ts";

export function errorHandler(
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).send("Something went wrong.");
}

export function applicationErrorHandler(
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof BudgetNotFoundError) {
    return res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof CategoryNotFoundError) {
    return res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseNotFoundError) {
    return res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseNotRelatedError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof MonthBudgetNotFoundError) {
    return res.status(404).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof MonthBudgetNotRelatedError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  next(err);
}

export function domainErrorHandler(
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof CategoryBudgetIdError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof CategoryNameDuplicateError) {
    return res.status(409).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof CategoryNameError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof CategoryNotRelatedError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseCategoryIdError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseDateError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseTagError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof ExpenseValueError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  if (err instanceof MonthBudgetValueError) {
    return res.status(422).json({
      code: err.code,
      message: err.message,
    });
  }
  next(err);
}
