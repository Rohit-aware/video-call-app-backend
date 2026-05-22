import { firestore } from "./firebase.admin";
import type { FcmTokenRecord } from "../types/fcm.types";
import { logger } from "../logging/logger";

const USERS_COLLECTION = "users";

export async function fetchFcmTokenRecord(userId: string): Promise<FcmTokenRecord | null> {
  const docRef = firestore.collection(USERS_COLLECTION).doc(userId);
  const snap = await docRef.get();

  if (!snap.exists) {
    logger.warn({ userId }, "User document not found in Firestore");
    return null;
  }

  const data = snap.data();

  if (data == null) {
    logger.warn({ userId }, "User document has no data");
    return null;
  }

  const fcmToken = data["fcmToken"];
  const platform = data["platform"];

  if (typeof fcmToken !== "string" || fcmToken.length === 0) {
    logger.warn({ userId }, "User FCM token is missing or invalid");
    return null;
  }

  const resolvedPlatform: "android" | "ios" =
    platform === "ios" ? "ios" : "android";

  return { fcmToken, platform: resolvedPlatform };
}
