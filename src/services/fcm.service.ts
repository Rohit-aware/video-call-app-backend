import { messaging } from "../firebase/firebase.admin";
import { buildFcmMessage } from "./fcm.builder";
import type { CallEventType, CallNotificationData } from "../types/call.types";
import type { FcmTokenRecord, FcmSendResult } from "../types/fcm.types";
import { logger } from "../logging/logger";

export async function sendCallNotification(
  tokenRecord: FcmTokenRecord,
  type: CallEventType,
  notificationData: Omit<CallNotificationData, "type">
): Promise<FcmSendResult> {
  const message = buildFcmMessage(
    tokenRecord.fcmToken,
    tokenRecord,
    type,
    notificationData
  );

  try {
    const messageId = await messaging.send(message);
    logger.info({ messageId, type, uuid: notificationData.uuid }, "FCM sent");
    return { success: true, messageId };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown FCM error";
    logger.error({ error: errorMessage, type, uuid: notificationData.uuid }, "FCM send failed");
    return { success: false, error: errorMessage };
  }
}
