import dotenv from "dotenv";
import { cleanEnv, num, str } from "envalid";
import path from "path";

// Declaring path for specific .env files
dotenv.config({ path: path.join(process.cwd(), ".env") });

const env = cleanEnv(process.env, {
  DEV_CLIENT_URL: str(),
  PROD_CLIENT_URL: str(),

  LOCAL_BACKEND_URL: str(),
  PROD_BACKEND_URL: str(),

  PORT: num(),
  BCRYPT_SALT_ROUNDS: num(),

  JWT_ACCESS_EXPIRES_IN: str(),
  JWT_REFRESH_EXPIRES_IN: str(),

  JWT_PASSWORD_RESET_EXPIRES_IN: str(),
  JWT_PASSWORD_RESET_TOKEN: str(),

  ADMIN_PASSWORD: str(),
  ADMIN_EMAIL: str(),

  JWT_ACCESS_TOKEN: str(),
  JWT_REFRESH_TOKEN: str(),

  JWT_EMAIL_VERIFICATION_TOKEN: str(),
  JWT_EMAIL_VERIFICATION_EXPIRES_IN: str(),

  JWT_OTP_TOKEN: str(),
  JWT_OTP_EXPIRES_IN: str(),

  DATABASE_URL: str(),

  SMTP_HOST: str(),
  SMTP_USER: str(),
  SMTP_PASS: str(),
  SMTP_PORT: num(),

  SUPPORT_TEAM_EMAIL: str(),

  STRIPE_SECRET_KEY: str(),
  PUBLISHABLE_STRIPE_SECRET_KEY: str(),
  STRIPE_WEB_HOOK_SECRET_KEY: str(),
});

export default env;
