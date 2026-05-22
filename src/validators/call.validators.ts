import { z } from "zod";

const callTypeSchema = z.enum(["audio", "video"]);

export const initiateCallSchema = z.object({
  callId: z.string().min(1).max(128),
  callerId: z.string().min(1).max(128),
  callerName: z.string().min(1).max(100),
  receiverId: z.string().min(1).max(128),
  meetingId: z.string().min(1).max(256),
  callType: callTypeSchema,
});

export const callActionSchema = z.object({
  callId: z.string().min(1).max(128),
  callerId: z.string().min(1).max(128),
  receiverId: z.string().min(1).max(128),
});

export type InitiateCallInput = z.infer<typeof initiateCallSchema>;
export type CallActionInput = z.infer<typeof callActionSchema>;
