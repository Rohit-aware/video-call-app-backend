import { Router } from "express";
import {
  handleInitiateCall,
  handleEndCall,
  handleRejectCall,
  handleAcceptCall,
} from "../controllers/call.controller";

const callRouter = Router();

callRouter.post("/initiate", handleInitiateCall);
callRouter.post("/end", handleEndCall);
callRouter.post("/reject", handleRejectCall);
callRouter.post("/accept", handleAcceptCall);

export { callRouter };
