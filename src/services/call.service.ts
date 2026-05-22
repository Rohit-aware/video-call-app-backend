import { fetchFcmTokenRecord } from "../firebase/firestore.repository";
import { sendCallNotification } from "./fcm.service";
import type { CallEventType, CallNotificationData, ApiResponse } from "../types/call.types";
import type { InitiateCallInput, CallActionInput } from "../validators/call.validators";
import { logger } from "../logging/logger";

async function resolveTokenOrFail(
  receiverId: string,
  callId: string,
  type: CallEventType
): Promise<{ token: import("../types/fcm.types").FcmTokenRecord } | { error: ApiResponse<null> }> {
  const tokenRecord = await fetchFcmTokenRecord(receiverId);

  if (tokenRecord == null) {
    logger.warn({ receiverId, callId, type }, "FCM token not found for receiver");
    return {
      error: {
        success: false,
        message: "Receiver device token not found",
        data: null,
      },
    };
  }

  return { token: tokenRecord };
}

function buildNotificationData(
  input: InitiateCallInput | CallActionInput,
  extra?: Partial<Omit<CallNotificationData, "type" | "uuid" | "callerId" | "timestamp">>
): Omit<CallNotificationData, "type"> {
  const base = {
    uuid: input.callId,
    callerId: input.callerId,
    callerName: "callerName" in input ? input.callerName : "",
    meetingId: "meetingId" in input ? input.meetingId : "",
    callType: "callType" in input ? input.callType : "audio" as const,
    timestamp: String(Date.now()),
    token: "",
    callerAvatarUrl: "",
    ...extra,
  };
  return base;
}

export async function initiateCall(
  input: InitiateCallInput
): Promise<ApiResponse<null>> {
  const resolved = await resolveTokenOrFail(input.receiverId, input.callId, "incoming_call");

  if ("error" in resolved) {
    return resolved.error;
  }

  const notifData = buildNotificationData(input);
  const result = await sendCallNotification(resolved.token, "incoming_call", notifData);

  if (!result.success) {
    return { success: false, message: result.error ?? "FCM delivery failed", data: null };
  }

  return { success: true, message: "Call initiated", data: null };
}

export async function endCall(input: CallActionInput): Promise<ApiResponse<null>> {
  const resolved = await resolveTokenOrFail(input.receiverId, input.callId, "cancel_call");

  if ("error" in resolved) {
    return resolved.error;
  }

  const notifData = buildNotificationData(input);
  const result = await sendCallNotification(resolved.token, "cancel_call", notifData);

  if (!result.success) {
    return { success: false, message: result.error ?? "FCM delivery failed", data: null };
  }

  return { success: true, message: "Call ended notification sent", data: null };
}

export async function rejectCall(input: CallActionInput): Promise<ApiResponse<null>> {
  const resolved = await resolveTokenOrFail(input.callerId, input.callId, "call_rejected");

  if ("error" in resolved) {
    return resolved.error;
  }

  const notifData = buildNotificationData(input);
  const result = await sendCallNotification(resolved.token, "call_rejected", notifData);

  if (!result.success) {
    return { success: false, message: result.error ?? "FCM delivery failed", data: null };
  }

  return { success: true, message: "Call rejected notification sent", data: null };
}

export async function acceptCall(input: CallActionInput): Promise<ApiResponse<null>> {
  const resolved = await resolveTokenOrFail(input.callerId, input.callId, "call_accepted");

  if ("error" in resolved) {
    return resolved.error;
  }

  const notifData = buildNotificationData(input);
  const result = await sendCallNotification(resolved.token, "call_accepted", notifData);

  if (!result.success) {
    return { success: false, message: result.error ?? "FCM delivery failed", data: null };
  }

  return { success: true, message: "Call accepted notification sent", data: null };
}
