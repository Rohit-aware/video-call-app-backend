export interface FcmSendResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export interface FcmTokenRecord {
  fcmToken: string;
  platform: "android" | "ios";
}
