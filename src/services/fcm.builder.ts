import type { Message, AndroidConfig, ApnsConfig } from "firebase-admin/messaging";
import type { CallNotificationData, CallEventType } from "../types/call.types";
import type { FcmTokenRecord } from "../types/fcm.types";

const FCM_CALL_CHANNEL_ID = "incoming_call_channel";
const FCM_TTL_SECONDS = 30;
const FCM_COLLAPSE_KEY = "voip_call";

function buildAndroidConfig(data: CallNotificationData): AndroidConfig {
  const base: AndroidConfig = {
    priority: "high",
    ttl: FCM_TTL_SECONDS * 1000,
    collapseKey: FCM_COLLAPSE_KEY,
    data: data as unknown as Record<string, string>,
  };

  if (data.type === "incoming_call") {
    return {
      ...base,
      data: {
        channelId: FCM_CALL_CHANNEL_ID,
        priority: "max",
      },
    };
  }

  return base;
}

function buildApnsConfig(data: CallNotificationData): ApnsConfig {
  const isIncoming = data.type === "incoming_call";

  const aps = isIncoming
    ? { contentAvailable: true as const, badge: 1, sound: "default" as const }
    : { contentAvailable: true as const, badge: 0 };

  return {
    headers: {
      "apns-priority": isIncoming ? "10" : "5",
      "apns-push-type": isIncoming ? "voip" : "background",
      "apns-expiration": String(Math.floor(Date.now() / 1000) + FCM_TTL_SECONDS),
      "apns-collapse-id": `${FCM_COLLAPSE_KEY}_${data.uuid}`,
    },
    payload: {
      aps,
      ...(data as unknown as Record<string, unknown>),
    },
  };
}

export function buildFcmMessage(
  token: string,
  tokenRecord: FcmTokenRecord,
  type: CallEventType,
  notificationData: Omit<CallNotificationData, "type">
): Message {
  const data: CallNotificationData = { type, ...notificationData };
  const stringData = data as unknown as Record<string, string>;
  const androidConfig = buildAndroidConfig(data);

  if (tokenRecord.platform === "ios") {
    return {
      token,
      android: androidConfig,
      apns: buildApnsConfig(data),
      data: stringData,
    };
  }

  return {
    token,
    android: androidConfig,
    data: stringData,
  };
}
