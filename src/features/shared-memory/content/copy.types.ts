/**
 * Copy for `/shared-memory`. Every claim mirrors the shipped Looma Docs behavior:
 * per-document memory (goal, tone, recent edits, accepted suggestions, chat) stored
 * on the user's machine and sent only to the configured AI provider on request.
 * Cross-app shared memory is presented as upcoming work, never as available.
 */
export interface SharedMemoryCopy {
  header: {
    back: string;
    telemetry: string;
    eyebrow: string;
    headline: string;
    accent: string;
    lead: string;
    meta: Array<{ label: string; value: string }>;
    primaryCta: string;
    secondaryCta: string;
  };
  what: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  panel: {
    header: string;
    title: string;
    docsCount: string;
    docTitle: string;
    editsLabel: string;
    goalPlaceholder: string;
    goalValue: string;
    tonePlaceholder: string;
    toneValue: string;
    caption: string;
  };
  remembers: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string; detail: string }>;
    mcpNote: string;
  };
  how: {
    eyebrow: string;
    title: string;
    steps: Array<{ title: string; description: string }>;
  };
  compare: {
    eyebrow: string;
    title: string;
    note: string;
    action: string;
    documentText: string;
    withoutLabel: string;
    withLabel: string;
    withoutText: string;
    withText: string;
    memoryChips: string[];
    withoutHint: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    points: Array<{ title: string; description: string }>;
  };
  roadmap: {
    eyebrow: string;
    title: string;
    lead: string;
    apps: Array<{ name: string; status: string; available: boolean; note: string }>;
    demoLabel: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ question: string; answer: string }>;
  };
  cta: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    code: string;
    ledger: Array<{ label: string; value: string }>;
    primary: string;
    secondary: string;
  };
}
