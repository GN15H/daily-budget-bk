import { type Request, type Response, type NextFunction } from "express";
import { DomainError } from "../../../../../../../shared/errors/domain-error.ts";
import { ApplicationError } from "../../../../../../../shared/errors/application-error.ts";

const statusByCode: Record<string, number> = {
  BUDGET_NOT_FOUND: 404,
  CATEGORY_NOT_FOUND: 404,
  EXPENSE_NOT_FOUND: 404,
  EXPENSE_NOT_RELATED: 422,
  MONTH_BUDGET_NOT_FOUND: 404,
  MONTH_BUDGET_NOT_RELATED: 422,
  INVALID_CATEGORY_BUDGET_ID: 422,
  DUPLICATE_CATEGORY_NAME: 409,
  INVALID_CATEGORY_NAME: 422,
  NOT_RELATED_CATEGORY: 422,
  INVALID_EXPENSE_CATEGORY_ID: 422,
  INVALID_EXPENSE_DATE: 422,
  INVALID_EXPENSE_TAG: 422,
  INVALID_EXPENSE_VALUE: 422,
  INVALID_MONTH_BUDGET_VALUE: 422,
  INVALID_BUDGET_NAME: 422,
  DUPLICATE_BUDGET_MEMBER: 409,
};

export const applicationErrorHandler = (
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof DomainError || err instanceof ApplicationError) {
    return res.status(statusByCode[err.code] ?? 422).json({
      code: err.code,
      message: err.message,
    });
  }
  return next(err);
};
