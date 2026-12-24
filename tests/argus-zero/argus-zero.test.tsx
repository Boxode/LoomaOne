import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ArgusZeroRoute, { metadata } from "@/app/apps/argus-zero/page";
import { LocaleProvider } from "@/shared/layout";
import {
  CONTROLS,
  RETRY_SCENARIOS,
  RULES,
  SCENARIOS,
  buildRetryTimeline,
  checkResult,
  gradeControls,
  scenarioSeverities,
  type ControlId,
  type ControlState,
} from "@/features/argus-zero/data";
import { getArgusZeroCopy } from "@/features/argus-zero";

const allControls = (state: ControlState) =>
  Object.fromEntries(CONTROLS.map((c) => [c.id, state])) as Record<ControlId, ControlState>;

describe("Argus Zero domain logic (mirrors the app's own rules)", () => {
  it("grades posture with weights 3/2/1 and the A–F thresholds", () => {
    expect(gradeControls(allControls(true)).grade).toBe("A");
    expect(gradeControls(allControls(false)).grade).toBe("F");

    // One failing high control out of 28 weight points: 25/28 = 89 % → B, not A.
    const oneHigh = { ...allControls(true), "check-required": false };
    expect(gradeControls(oneHigh).grade).toBe("B");

    // Only low controls failing: 26/28 = 93 % → A.
    const onlyLow = { ...allControls(true), "codeowners": false, "security-policy": false };
    expect(gradeControls(onlyLow).grade).toBe("A");
  });

  it("ignores unverified controls and gives no grade when fewer than half were verified", () => {
    const sevenUnknown = allControls(true);
    for (const c of CONTROLS.slice(0, 7)) sevenUnknown[c.id] = null;
    expect(gradeControls(sevenUnknown).grade).toBeNull();

    const sixUnknown = allControls(true);
    for (const c of CONTROLS.slice(0, 6)) sixUnknown[c.id] = null;
    expect(gradeControls(sixUnknown)).toMatchObject({ grade: "A", verified: 7 });
  });

  it("maps findings to check results: high blocks, medium warns, low informs", () => {
    expect(checkResult(["high", "low"], false, false)).toBe("failure");
    expect(checkResult(["medium"], false, false)).toBe("neutral");
    expect(checkResult(["low"], false, false)).toBe("success");
    expect(checkResult([], false, false)).toBe("success");
    // A partial review is never green, and STRICT=true turns it red.
    expect(checkResult([], true, false)).toBe("neutral");
    expect(checkResult([], true, true)).toBe("failure");
  });

  it("gives every simulator scenario the result it advertises", () => {
    const result = (id: string, strict = false) => {
      const s = SCENARIOS.find((x) => x.id === id)!;
      return checkResult(
        scenarioSeverities(s),
        s.files.some((f) => f.skipped),
        strict
      );
    };
    expect(result("install-script")).toBe("failure");
    expect(result("pasted-token")).toBe("failure");
    expect(result("workflow")).toBe("neutral");
    expect(result("lookalike")).toBe("failure");
    expect(result("hardening")).toBe("success");
    expect(result("ignored")).toBe("neutral");
    expect(result("ignored", true)).toBe("failure");
  });

  it("re-runs failed jobs up to MAX_RERUNS times before opening an issue", () => {
    const flaky = RETRY_SCENARIOS.find((s) => s.id === "flaky")!;
    expect(buildRetryTimeline(flaky, 3).map((s) => s.action)).toEqual([
      "rerun",
      "rerun",
      "resolve",
    ]);
    // Not enough retries for the flaky run to recover.
    expect(buildRetryTimeline(flaky, 1).map((s) => s.action)).toEqual(["rerun", "escalate"]);

    const broken = RETRY_SCENARIOS.find((s) => s.id === "broken")!;
    const timeline = buildRetryTimeline(broken, 3);
    expect(timeline).toHaveLength(4); // original run + 3 re-runs
    expect(timeline.at(-1)?.action).toBe("escalate");
    expect(buildRetryTimeline(broken, 0).map((s) => s.action)).toEqual(["escalate"]);

    // Invalid and excluded workflows are never re-run.
    for (const id of ["invalid", "excluded"] as const) {
      const steps = buildRetryTimeline(
        RETRY_SCENARIOS.find((s) => s.id === id)!,
        3
      );
      expect(steps.map((s) => s.action)).toEqual(["escalate"]);
    }
  });

  it("describes every rule in both locales, with unique identifiers", () => {
    expect(new Set(RULES.map((r) => r.id)).size).toBe(RULES.length);
    for (const locale of ["en", "es-MX"] as const) {
      const copy = getArgusZeroCopy(locale);
      for (const rule of RULES) expect(copy.catalog.rules[rule.id].length).toBeGreaterThan(8);
      for (const control of CONTROLS) expect(copy.audit.controls[control.id]).toBeTruthy();
    }
  });
});

describe("/apps/argus-zero page", () => {
  it("exports metadata and renders the English page by default", () => {
    expect(metadata.title).toBe("Argus Zero");
    render(<ArgusZeroRoute />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: /second pair of eyes/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /view on github/i })[0]).toHaveAttribute(
      "href",
      "https://github.com/Boxode/argus-zero"
    );
  });

  it("renders in Spanish when the locale is es-MX", () => {
    render(
      <LocaleProvider initialLocale="es-MX">
        <ArgusZeroRoute />
      </LocaleProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /segundo par de ojos/i })
    ).toBeInTheDocument();
  });

  it("lets the visitor change the pull request check result", async () => {
    const user = userEvent.setup();
    render(<ArgusZeroRoute />);

    const tabs = screen.getByRole("tablist", { name: "Choose a change" });
    expect(within(tabs).getByRole("tab", { name: /Install script/ })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(within(screen.getByRole("tabpanel")).getByText("Failure")).toBeInTheDocument();

    await user.click(within(tabs).getByRole("tab", { name: /Hardening gap/ }));
    expect(within(screen.getByRole("tabpanel")).getByText("Success")).toBeInTheDocument();

    await user.click(within(tabs).getByRole("tab", { name: /Ignored path/ }));
    expect(within(screen.getByRole("tabpanel")).getByText("Neutral")).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: /STRICT=true/ }));
    expect(within(screen.getByRole("tabpanel")).getByText("Failure")).toBeInTheDocument();
  });

  it("filters the rule catalog by area and severity", async () => {
    const user = userEvent.setup();
    render(<ArgusZeroRoute />);

    expect(screen.getByText(`${RULES.length} rules`)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^Secrets/ }));
    const secrets = RULES.filter((r) => r.category === "secrets").length;
    expect(screen.getByText(`${secrets} rules`)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "low" }));
    expect(screen.getByText("No rule matches that search.")).toBeInTheDocument();
  });

  it("recomputes the posture grade when a control is toggled", async () => {
    const user = userEvent.setup();
    render(<ArgusZeroRoute />);

    // Starting repository: B (77 %), 12 of 13 controls verified.
    expect(screen.getByText("12 / 13")).toBeInTheDocument();
    expect(screen.getAllByText("77 %").length).toBeGreaterThan(0);

    // A failing control cycles to "not verified": it stops counting against the grade (20 of 23 points = 87 %).
    await user.click(screen.getByRole("button", { name: /The Argus Zero check is required/ }));
    expect(screen.getByText("11 / 13")).toBeInTheDocument();
    expect(screen.getAllByText("87 %").length).toBeGreaterThan(0);
  });
});
