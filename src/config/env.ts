import * as dotenv from "dotenv";
import * as path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

function toBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.toLowerCase() === "true";
}

type BrowserName = "chromium" | "firefox" | "webkit";

function toBrowser(value: string | undefined): BrowserName {
  const valid: BrowserName[] = ["chromium", "firefox", "webkit"];
  const lower = (value ?? "chromium").toLowerCase() as BrowserName;
  return valid.includes(lower) ? lower : "chromium";
}

export const config = {
  BASE_URL: process.env.BASE_URL ?? "https://www.saucedemo.com",
  SAUCE_USERNAME: process.env.SAUCE_USERNAME ?? "standard_user",
  SAUCE_PASSWORD: process.env.SAUCE_PASSWORD ?? "secret_sauce",
  BROWSER: toBrowser(process.env.BROWSER),
  HEADLESS: toBool(process.env.HEADLESS, true),
} as const;
