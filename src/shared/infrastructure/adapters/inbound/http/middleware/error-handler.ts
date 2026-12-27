import { ApplicationError } from "../../../../../errors/application-error.ts";
import { DomainError } from "../../../../../errors/domain-error.ts";
import type { Request, Response, NextFunction } from "express";

export const applicationErrorHandler = (errorMap: Record<string, number>) => {
  return (err: Error, _: Request, res: Response, next: NextFunction) => {
    if (err instanceof DomainError || err instanceof ApplicationError) {
      return res.status(errorMap[err.code] ?? 422).json({
        code: err.code,
        message: err.message,
      });
    }
    return next(err);
  };
};
