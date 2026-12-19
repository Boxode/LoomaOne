"use client";

import { useCallback, useEffect, useState } from "react";
import type { BillingResponse } from "@/features/billing/lib/subscription-summary";

export type BillingLoad =
  { kind: "loading" } | { kind: "failed" } | { kind: "ready"; data: BillingResponse };

export interface BillingState {
  load: BillingLoad;
  refresh: () => Promise<void>;
}

async function fetchBilling(): Promise<BillingLoad> {
  try {
    const response = await fetch("/api/account/subscription", {
      credentials: "same-origin",
      cache: "no-store",
    });
    if (!response.ok) return { kind: "failed" };
    return { kind: "ready", data: (await response.json()) as BillingResponse };
  } catch {
    return { kind: "failed" };
  }
}

/** One request shared by the credits and subscription cards of /account. */
export function useBilling(): BillingState {
  const [load, setLoad] = useState<BillingLoad>({ kind: "loading" });

  const refresh = useCallback(async () => {
    setLoad({ kind: "loading" });
    setLoad(await fetchBilling());
  }, []);

  useEffect(() => {
    let active = true;
    void fetchBilling().then((result) => {
      if (active) setLoad(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return { load, refresh };
}
