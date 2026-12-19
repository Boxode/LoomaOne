export interface ApiResult {
  ok: boolean;
  status: number;
  code: string | null;
}

/** POSTs JSON to one of our own routes and returns only the machine-readable outcome. */
export async function postJson(url: string, payload: Record<string, unknown>): Promise<ApiResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
    });
    let code: string | null = null;
    try {
      const data = (await response.json()) as { code?: unknown };
      if (typeof data.code === "string") code = data.code;
    } catch {
      // Non-JSON body: keep `code` null.
    }
    return { ok: response.ok, status: response.status, code };
  } catch {
    return { ok: false, status: 0, code: "network" };
  }
}
