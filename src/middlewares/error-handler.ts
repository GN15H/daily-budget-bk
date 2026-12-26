import { type Request, type Response, type NextFunction } from "express";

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
