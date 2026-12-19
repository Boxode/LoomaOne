/**
 * Minimal Polar.sh REST client (fetch only, so it runs on Cloudflare Workers).
 * `POLAR_ACCESS_TOKEN` is an organization access token and must stay server-side.
 */
export interface PolarConfig {
  token: string;
  baseUrl: string;
  creditsMeterId: string | null;
}

const API_VERSION = "2026-10";

export function getPolarConfig(): PolarConfig | null {
  const token = process.env.POLAR_ACCESS_TOKEN?.trim();
  if (!token) return null;
  const sandbox = process.env.POLAR_SERVER?.trim().toLowerCase() === "sandbox";
  return {
    token,
    baseUrl: sandbox ? "https://sandbox-api.polar.sh" : "https://api.polar.sh",
    creditsMeterId: process.env.POLAR_CREDITS_METER_ID?.trim() || null,
  };
}

export interface PolarResult<T> {
  status: number;
  data: T | null;
}

/** Calls Polar with a hard timeout. Never logs the token or response bodies. */
export async function polarFetch<T>(
  config: PolarConfig,
  path: string,
  options: { method?: string; bearer?: string; body?: unknown; version?: string } = {}
): Promise<PolarResult<T>> {
  try {
    const response = await fetch(`${config.baseUrl}${path}`, {
      method: options.method ?? "GET",
      headers: {
        "Authorization": `Bearer ${options.bearer ?? config.token}`,
        "Accept": "application/json",
        "Polar-Version": options.version ?? API_VERSION,
        ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    let data: T | null = null;
    try {
      data = (await response.json()) as T;
    } catch {
      // Empty or non-JSON body.
    }
    return { status: response.status, data };
  } catch {
    return { status: 0, data: null };
  }
}
