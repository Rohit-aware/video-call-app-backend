import type { Request, Response, NextFunction } from "express";
import { initiateCallSchema, callActionSchema } from "../validators/call.validators";
import type { InitiateCallInput, CallActionInput } from "../validators/call.validators";
import { initiateCall, endCall, rejectCall, acceptCall } from "../services/call.service";
import { logger } from "../logging/logger";

function parseInitiateBody(body: unknown, res: Response): InitiateCallInput | null {
  const parsed = initiateCallSchema.safeParse(body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Validation failed", data: parsed.error.format() });
    return null;
  }
  return parsed.data;
}

function parseActionBody(body: unknown, res: Response): CallActionInput | null {
  const parsed = callActionSchema.safeParse(body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Validation failed", data: parsed.error.format() });
    return null;
  }
  return parsed.data;
}

export async function handleInitiateCall(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const input = parseInitiateBody(req.body, res);
  if (input == null) return;

  try {
    const result = await initiateCall(input);
    res.status(result.success ? 200 : 502).json(result);
  } catch (err) {
    logger.error({ err }, "Unhandled error in handleInitiateCall");
    next(err);
  }
}

export async function handleEndCall(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const input = parseActionBody(req.body, res);
  if (input == null) return;

  try {
    const result = await endCall(input);
    res.status(result.success ? 200 : 502).json(result);
  } catch (err) {
    logger.error({ err }, "Unhandled error in handleEndCall");
    next(err);
  }
}

export async function handleRejectCall(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const input = parseActionBody(req.body, res);
  if (input == null) return;

  try {
    const result = await rejectCall(input);
    res.status(result.success ? 200 : 502).json(result);
  } catch (err) {
    logger.error({ err }, "Unhandled error in handleRejectCall");
    next(err);
  }
}

export async function handleAcceptCall(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const input = parseActionBody(req.body, res);
  if (input == null) return;

  try {
    const result = await acceptCall(input);
    res.status(result.success ? 200 : 502).json(result);
  } catch (err) {
    logger.error({ err }, "Unhandled error in handleAcceptCall");
    next(err);
  }
}
