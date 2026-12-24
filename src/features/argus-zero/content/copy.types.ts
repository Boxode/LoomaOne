import type {
  ControlId,
  RetryScenarioId,
  RuleCategory,
  RuleId,
  ScenarioId,
  Severity,
} from "../data";

/**
 * Copy for `/apps/argus-zero`. Every claim mirrors the Argus Zero README and source
 * (github.com/Boxode/argus-zero): nothing here is a promise the project does not keep today.
 * `Record<...>` types force both locales to cover every rule, control and scenario.
 */
export interface ArgusZeroCopy {
  header: {
    back: string;
    telemetry: string;
    eyebrow: string;
    headline: string;
    accent: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    meta: Array<{ label: string; value: string }>;
    heroCardLabel: string;
    heroCardNote: string;
  };
  why: {
    eyebrow: string;
    title: string;
    lead: string;
    note: string;
    principles: Array<{ title: string; description: string }>;
  };
  review: {
    eyebrow: string;
    title: string;
    lead: string;
    scenarios: Record<ScenarioId, { title: string; summary: string }>;
    ui: {
      pickLabel: string;
      diffLabel: string;
      notReviewed: string;
      annotationLabel: string;
      checkLabel: string;
      findingsLabel: string;
      noFindings: string;
      strictLabel: string;
      strictHint: string;
      requiredLabel: string;
      requiredHint: string;
      results: Record<"failure" | "neutral" | "success", { label: string; detail: string }>;
      merge: { blocked: string; warned: string; open: string; unprotected: string };
      severity: Record<Severity | "varies", string>;
      disclaimer: string;
    };
  };
  catalog: {
    eyebrow: string;
    title: string;
    lead: string;
    categories: Record<RuleCategory, string>;
    all: string;
    countLabel: string;
    severityNote: string;
    severityVaries: string;
    searchLabel: string;
    searchPlaceholder: string;
    empty: string;
    footnote: string;
    rules: Record<RuleId, string>;
    extras: Array<{ title: string; description: string }>;
  };
  audit: {
    eyebrow: string;
    title: string;
    lead: string;
    gradeLabel: string;
    noGrade: string;
    noGradeHint: string;
    states: { ok: string; fail: string; unknown: string };
    cycleHint: string;
    verifiedLabel: string;
    scoreLabel: string;
    weights: string;
    thresholds: string;
    reset: string;
    controls: Record<ControlId, string>;
    reports: Array<{ title: string; description: string }>;
  };
  workflows: {
    eyebrow: string;
    title: string;
    lead: string;
    scenarios: Record<RetryScenarioId, { label: string; description: string }>;
    maxRerunsLabel: string;
    run: string;
    replay: string;
    original: string;
    rerunLabel: string;
    attemptLabel: string;
    conclusions: Record<"failure" | "success" | "startup_failure", string>;
    actions: Record<"rerun" | "escalate" | "resolve", string>;
    outcomes: {
      idle: string;
      resolve: string;
      escalate: string;
      escalateExcluded: string;
      escalateInvalid: string;
    };
    issueTitle: string;
    issueIncludes: string[];
    footnote: string;
  };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    nodes: {
      github: { title: string; subtitle: string };
      server: { title: string; subtitle: string };
      rules: { title: string; subtitle: string };
      osv: { title: string; subtitle: string };
      claude: { title: string; subtitle: string };
      outputs: { title: string; subtitle: string };
      notify: { title: string; subtitle: string };
    };
    optional: string;
    stateTitle: string;
    stateBody: string;
    eventsTitle: string;
    events: Array<{ event: string; handler: string }>;
  };
  safety: {
    eyebrow: string;
    title: string;
    lead: string;
    cannotTitle: string;
    cannot: string[];
    cannotNote: string;
    writeTitle: string;
    write: Array<{ name: string; use: string }>;
    readTitle: string;
    read: Array<{ name: string; use: string }>;
    leavesTitle: string;
    leaves: Array<{ what: string; where: string }>;
    alertsTitle: string;
    alerts: string[];
  };
  ai: {
    eyebrow: string;
    title: string;
    lead: string;
    offBadge: string;
    features: Array<{ title: string; description: string }>;
    warning: string;
    unverified: string;
  };
  start: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: Array<{ title: string; description: string }>;
    requiredTitle: string;
    requiredBody: string;
    tryTitle: string;
    tryBody: string;
    configTitle: string;
    configBody: string;
    requirementsTitle: string;
    requirements: string[];
    copy: string;
    copied: string;
  };
  limits: {
    eyebrow: string;
    title: string;
    lead: string;
    items: string[];
    status: { title: string; body: string };
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    groups: Array<{
      label: string;
      items: Array<{
        question: string;
        /** One direct sentence; the answer in short. */
        answer: string;
        /** Supporting detail, shown as a list under the answer. */
        points?: string[];
      }>;
    }>;
  };
  cta: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    code: string;
    primary: string;
    secondary: string;
    ledger: Array<{ label: string; value: string }>;
  };
}
