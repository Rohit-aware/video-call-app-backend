import admin from "firebase-admin";
import { env } from "../config/env.config";
import { logger } from "../logging/logger";

function initializeFirebaseAdmin(): admin.app.App {
  if (admin.apps.length > 0) {
    const existingApp = admin.apps[0];
    if (existingApp != null) {
      return existingApp;
    }
  }

  const privateKey = env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n");

  const app = admin.initializeApp({
    credential: admin.credential.cert({
      projectId: env.FIREBASE_PROJECT_ID,
      clientEmail: env.FIREBASE_CLIENT_EMAIL,
      privateKey,
    }),
  });

  logger.info({ projectId: env.FIREBASE_PROJECT_ID }, "Firebase Admin initialized");
  return app;
}

export const firebaseApp = initializeFirebaseAdmin();
export const firestore = admin.firestore(firebaseApp);
export const messaging = admin.messaging(firebaseApp);
