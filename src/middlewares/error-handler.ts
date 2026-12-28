import { type Request, type Response, type NextFunction } from "express";

export function errorHandler(
  err: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }
  const status = err.status ?? 500;
  if (status >= 500) {
    req.log.error({ err });
    console.error(err.stack);
  }
  res.status(status).json({
    message: status < 500 ? "Invalid request" : "Something went wrong",
  });
}
