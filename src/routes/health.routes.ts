import { Router } from "express";
import type { Request, Response } from "express";

const healthRouter = Router();

healthRouter.get("/", (_req: Request, res: Response): void => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

export { healthRouter };
