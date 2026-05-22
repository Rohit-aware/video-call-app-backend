export interface AppEnv {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  ALLOWED_ORIGINS: string[];
  FIREBASE_PROJECT_ID: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string;
  RATE_LIMIT_WINDOW_MS: number;
  RATE_LIMIT_MAX_REQUESTS: number;
}
