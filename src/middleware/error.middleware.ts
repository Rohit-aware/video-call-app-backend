import type { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { logger } from "../logging/logger";

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const message = err instanceof Error ? err.message : "Internal server error";

  logger.error({ err }, "Unhandled exception");

  res.status(500).json({
    success: false,
    message,
    data: null,
  });
};

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: null,
  });
};
