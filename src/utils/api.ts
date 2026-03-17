import { APIRequestContext, request } from "playwright";
import { config } from "../config/env";

/**
 * Creates a Playwright API request context for direct HTTP calls.
 * Use this for API-level tests or setup/teardown via REST endpoints.
 */
export async function createApiContext(): Promise<APIRequestContext> {
  return request.newContext({
    baseURL: config.BASE_URL,
    extraHTTPHeaders: {
      Accept: "application/json",
    },
  });
}
