export interface PressKitCopy {
  header: {
    telemetry: string;
    eyebrow: string;
    headline: string;
    accent: string;
    lead: string;
    meta: Array<{ label: string; value: string }>;
    downloadAll: string;
    downloadAllNote: string;
    contact: string;
    back: string;
  };
  nav: Array<{ id: string; label: string }>;
  about: {
    code: string;
    title: string;
    description: string;
    tabs: { short: string; medium: string; long: string };
    words: string;
    copy: string;
    copied: string;
    factsTitle: string;
    facts: Array<{ label: string; value: string }>;
    pillarsTitle: string;
    pillars: Array<{ title: string; detail: string }>;
  };
  logos: {
    code: string;
    title: string;
    description: string;
    backdrops: { void: string; paper: string };
    backdropLabel: string;
    download: { svg: string; png: string; png2: string };
    kinds: { symbol: string; app: string };
    licenseNote: string;
  };
  usage: {
    code: string;
    title: string;
    description: string;
    clearSpace: { title: string; body: string; label: string };
    minSize: { title: string; body: string; digital: string; print: string; app: string };
    dosTitle: string;
    dos: Array<{ id: "void" | "paper" | "space" | "size"; title: string; detail: string }>;
    dontsTitle: string;
    donts: Array<{
      id: "stretch" | "rotate" | "recolor" | "effects" | "busy" | "crop" | "contrast" | "outline";
      title: string;
      detail: string;
    }>;
    naming: {
      title: string;
      body: string;
      correctLabel: string;
      incorrectLabel: string;
      correct: string[];
      incorrect: string[];
    };
  };
  color: {
    code: string;
    title: string;
    description: string;
    groups: { foundation: string; starlight: string; apps: string };
    copyHint: string;
    copiedHint: string;
    gradientsTitle: string;
    contrastTitle: string;
    contrastBody: string;
    contrastCols: { pair: string; ratio: string; level: string };
    balanceTitle: string;
    balanceBody: string;
    balance: Array<{ label: string; pct: number; hex: string }>;
    rules: string[];
  };
  type: {
    code: string;
    title: string;
    description: string;
    families: Array<{
      id: "serif" | "sans" | "mono";
      name: string;
      role: string;
      designer: string;
      license: string;
      sample: string;
      usage: string;
      weights: string;
      href: string;
      get: string;
    }>;
    alphabet: string;
    hierarchyTitle: string;
    hierarchy: Array<{
      label: string;
      spec: string;
      sample: string;
      kind: "display" | "h2" | "body" | "label";
    }>;
    rulesTitle: string;
    do: string[];
    dont: string[];
    doLabel: string;
    dontLabel: string;
  };
  voice: {
    code: string;
    title: string;
    description: string;
    traits: Array<{ title: string; detail: string }>;
    sayLabel: string;
    avoidLabel: string;
    say: string[];
    avoid: string[];
  };
  contact: {
    code: string;
    title: string;
    body: string;
    cta: string;
    terms: string[];
    imagery: { title: string; body: string; download: string };
  };
}
