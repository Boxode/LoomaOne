import type { ArgusZeroCopy } from "./copy.types";

export const ARGUS_ZERO_EN: ArgusZeroCopy = {
  header: {
    back: "Looma One",
    telemetry: "OPEN SOURCE · SELF-HOSTED",
    eyebrow: "Argus Zero · GitHub App · By the Boxode team",
    headline: "A second pair of eyes that never gets tired.",
    accent: "never gets tired.",
    lead: "Argus Zero is a self-hosted GitHub App that reviews every pull request and push for malicious code, leaked secrets and vulnerabilities, audits your repositories every day, and re-runs failed Actions before bothering you. And it says plainly what it could not check.",
    primaryCta: "View on GitHub",
    secondaryCta: "How it works",
    meta: [
      { label: "License", value: "Apache 2.0" },
      { label: "Runs on", value: "Node.js 24+" },
      { label: "State", value: "No database" },
      { label: "Version", value: "1.0.0 · first release" },
    ],
    heroCardLabel: "Check run · Argus Zero",
    heroCardNote: "Simulated example",
  },
  why: {
    eyebrow: "Why it exists",
    title: "Reviews get approved in a hurry.",
    lead: "A postinstall script, a token pasted “just to test”, a dependency with a name one letter off, or a workflow that hands secrets to a fork can slip through a tired review. Argus Zero reads every change the same way, every time.",
    note: "Argus Zero complements human review, CodeQL, secret scanning and Dependabot. It does not replace them.",
    principles: [
      {
        title: "Never approve by mistake",
        description:
          "If the review crashes, the check turns red. If part of a change could not be read, the check is not green.",
      },
      {
        title: "Least privilege",
        description:
          "It cannot change code, merge pull requests or edit settings. Almost every permission is read-only.",
      },
      {
        title: "Do not help the attacker",
        description:
          "Security details are never written to a public repository by the alerting system.",
      },
      {
        title: "A PR cannot switch off its own review",
        description:
          "Settings are always read from the default branch, never from the change under review.",
      },
      {
        title: "Code under review is untrusted data",
        description:
          "That includes any text in it aimed at an AI reviewer. Instructions hidden in a diff are not followed.",
      },
    ],
  },
  review: {
    eyebrow: "Pull request review",
    title: "See what a check says before it says it.",
    lead: "Pick a change. Argus Zero publishes one check per pull request, with inline annotations and a single comment it updates in place. The worst finding decides the result: high blocks, medium warns, low informs.",
    scenarios: {
      "install-script": {
        title: "Install script",
        summary: "A postinstall hook that downloads and runs a remote script.",
      },
      "pasted-token": {
        title: "Pasted token",
        summary: "A GitHub token written straight into the source.",
      },
      "workflow": {
        title: "Risky workflow",
        summary: "A workflow with secrets access that also trusts text from the PR.",
      },
      "lookalike": {
        title: "Look-alike package",
        summary: "A new dependency whose name is one letter off a popular one.",
      },
      "hardening": {
        title: "Hardening gap",
        summary: "A weak hash used for a cache key. Worth knowing, not worth blocking.",
      },
      "ignored": {
        title: "Ignored path",
        summary: "Part of the change matches ignore_paths, so it is not reviewed.",
      },
    },
    ui: {
      pickLabel: "Choose a change",
      diffLabel: "Changed lines",
      notReviewed: "Not reviewed (matches ignore_paths)",
      annotationLabel: "Inline annotation",
      checkLabel: "Argus Zero",
      findingsLabel: "Findings",
      noFindings: "No findings",
      strictLabel: "STRICT=true",
      strictHint: "Also block when something could not be reviewed.",
      requiredLabel: "Required check",
      requiredHint: "Added to the repository ruleset.",
      results: {
        failure: { label: "Failure", detail: "A high finding, or the review itself failed." },
        neutral: { label: "Neutral", detail: "A medium finding, or a partial review." },
        success: { label: "Success", detail: "No findings, or only low ones." },
      },
      merge: {
        blocked: "Merge blocked by the required check",
        warned: "Merge allowed. The result is a warning.",
        open: "Merge allowed. Nothing to block.",
        unprotected: "Check is red, but it is not required: the merge is still possible.",
      },
      severity: { high: "high", medium: "medium", low: "low", varies: "per advisory" },
      disclaimer:
        "Illustration built from the real rule identifiers. Real output depends on the repository and its settings.",
    },
  },
  catalog: {
    eyebrow: "What it detects",
    title: "Sixty-odd rules, each with a name you can silence.",
    lead: "Every rule has an identifier you can put in disabled_rules, and a severity that maps straight to the check result. Filter by area or by severity.",
    categories: {
      malware: "Malicious code",
      secrets: "Secrets",
      vulnerabilities: "Vulnerabilities",
      workflows: "Workflows & infra",
      dependencies: "Dependencies",
    },
    all: "All",
    countLabel: "rules",
    severityNote: "High blocks · medium warns · low informs",
    severityVaries: "per advisory",
    searchLabel: "Search rules",
    searchPlaceholder: "Search by name or text",
    empty: "No rule matches that search.",
    footnote:
      "opaque-binary is medium in pull requests and low in audits. Expect false positives and attacks it misses.",
    rules: {
      "remote-exec": "Downloading and running a remote script",
      "powershell-download": "PowerShell download-and-execute or encoded commands",
      "obfuscated-exec": "Executing decoded or obfuscated code",
      "reverse-shell": "Reverse shells",
      "env-exfil": "Sending all environment variables elsewhere",
      "exfil-host": "Services commonly used to exfiltrate data",
      "bidi-chars": "Trojan Source bidirectional characters",
      "invisible-chars": "Invisible Unicode that can hide code or AI instructions",
      "wallet-theft": "Access to credential files or crypto wallets",
      "insecure-registry": "Packages downloaded over plain HTTP",
      "homoglyph": "Latin mixed with look-alike Cyrillic or Greek letters",
      "hidden-code": "Code pushed off screen with whitespace",
      "long-base64": "Very long base64 blocks",
      "install-hook": "Scripts that run automatically on install",
      "huge-line": "Minified or obfuscated lines nobody can review",
      "opaque-binary": "Executables and compiled files",
      "private-key": "Private keys",
      "github-token": "GitHub tokens",
      "gitlab-token": "GitLab tokens",
      "aws-key": "AWS access keys",
      "azure-storage": "Azure storage connection strings",
      "google-key": "Google API keys",
      "slack-token": "Slack tokens",
      "stripe-key": "Stripe live keys",
      "sendgrid-key": "SendGrid keys",
      "ai-key": "AI provider API keys",
      "npm-token": "npm and PyPI tokens",
      "db-url": "Database URLs with a password",
      "hardcoded-password": "Passwords or secrets written in code",
      "jwt-none": "JWT accepted without signature verification",
      "sql-injection": "Queries built from variable text",
      "command-injection": "Commands built from variable text",
      "unsafe-deserialization": "Deserialization that can run code",
      "php-unserialize": "User input reaching PHP code execution",
      "dynamic-eval": "Evaluating dynamic strings",
      "tls-disabled": "Certificate verification turned off",
      "weak-random": "Math.random() used for tokens or passwords",
      "weak-password-hash": "bcrypt cost below 10",
      "sensitive-log": "Sensitive data written to logs",
      "error-leak": "Internal errors sent to users",
      "insecure-cookie": "Cookies without protection flags",
      "brute-force": "Login routes with no visible attempt limit",
      "xss-sink": "Hardening gap: HTML injection sinks",
      "weak-hash": "Hardening gap: MD5 or SHA-1",
      "timing-compare": "Hardening gap: secrets compared in variable time",
      "user-enumeration": "Hardening gap: messages that reveal whether an account exists",
      "open-cors": "Hardening gap: CORS open to everyone",
      "debug-enabled": "Hardening gap: debug mode left on",
      "all-secrets": "Workflows exposing every secret",
      "secret-exfil": "Workflows sending secrets to a remote host",
      "pr-target": "pull_request_target with access to secrets",
      "script-injection": "Third-party text interpolated into a workflow",
      "write-all": "Workflows requesting write access to everything",
      "privileged-container": "Privileged containers",
      "public-cloud": "Public cloud resources",
      "docker-secret": "Secrets baked into image layers",
      "unpinned-action": "Unpinned third-party actions",
      "docker-latest": "Unpinned base images",
      "malicious-package": "Packages reported as malicious in OSV",
      "vulnerable-dependency": "Known vulnerabilities, grouped with the version that fixes them",
      "typosquat": "Names one edit away from a popular npm or PyPI package",
      "unusual-source": "Packages that do not come from the official registry",
    },
    extras: [
      {
        title: "Six package ecosystems",
        description:
          "npm, Python, Rust, Go, PHP and Ruby. One finding per package and version, checked against OSV.dev.",
      },
      {
        title: "Secrets that were deleted later",
        description:
          "Pushes scan every branch, including a secret added and then removed in a later commit (last 30 commits of the push).",
      },
      {
        title: "Files a person should read",
        description:
          "Workflows, Argus Zero settings, CODEOWNERS, registry config, editor and dev container files, AI assistant instructions, infrastructure, auth and payment code, migrations and submodules.",
      },
      {
        title: "Warning signs",
        description:
          "A first-time contributor, more than 800 changed lines, a lockfile changed without package.json, an empty description. They inform; they do not block.",
      },
    ],
  },
  audit: {
    eyebrow: "Daily audit",
    title: "A grade for how well the repository defends itself.",
    lead: "Once a day Argus Zero reads all code, dependencies and settings of every repository where the App is installed. Thirteen controls are graded A to F, each with the exact setting to change. Click a control to cycle it: passing, failing, or could not be verified.",
    gradeLabel: "Posture grade",
    noGrade: "No grade",
    noGradeHint: "Fewer than half of the controls could be verified, so Argus Zero gives no grade.",
    states: { ok: "Passing", fail: "Failing", unknown: "Not verified" },
    cycleHint: "Click to change",
    verifiedLabel: "verified",
    scoreLabel: "Weighted score",
    weights: "Weights: high = 3 · medium = 2 · low = 1",
    thresholds: "A from 90 % · B from 75 % · C from 60 % · D from 40 % · F below",
    reset: "Reset",
    controls: {
      "review-required": "PRs need approval to reach the default branch",
      "check-required": "The Argus Zero check is required",
      "secret-scanning": "Secret scanning enabled",
      "push-protection": "Push protection enabled",
      "stale-reviews": "Approvals dismissed on new commits",
      "force-push": "Force pushes blocked",
      "dependabot": "Dependabot alerts enabled",
      "token-readonly": "Workflow token read-only by default",
      "workflows-approve": "Workflows cannot approve PRs",
      "deploy-keys": "No deploy keys with write access",
      "webhooks-https": "Webhooks use verified HTTPS",
      "codeowners": "CODEOWNERS exists",
      "security-policy": "Security policy exists",
    },
    reports: [
      {
        title: "One security report per repository",
        description:
          "Updated in place, never duplicated. Notifications go out only when something high appears.",
      },
      {
        title: "A separate code quality report",
        description:
          "Oversized files and functions, repeated blocks, tangled logic. It suggests; it never blocks.",
      },
      {
        title: "Risky events, as they happen",
        description:
          "Repository made public, protections removed, writable deploy keys, new collaborators, and GitHub security alerts.",
      },
      {
        title: "Merges that skipped review",
        description:
          "A PR merged without approval, with commits added after approval, or while Argus Zero was red. Also direct and forced pushes to the default branch.",
      },
    ],
  },
  workflows: {
    eyebrow: "Failed GitHub Actions",
    title: "It retries first, and only then bothers you.",
    lead: "Flaky runs fix themselves. Argus Zero re-runs only the failed jobs, up to three times, and opens an issue only when retrying has stopped helping. Choose what the workflow does and watch the policy decide.",
    scenarios: {
      flaky: { label: "Flaky test", description: "Fails twice, then passes." },
      broken: { label: "Real failure", description: "Fails on every attempt." },
      invalid: { label: "Invalid workflow", description: "It never even starts." },
      excluded: { label: "Excluded workflow", description: "A deployment you never want re-run." },
    },
    maxRerunsLabel: "MAX_RERUNS",
    run: "Run the policy",
    replay: "Run again",
    original: "Original run",
    rerunLabel: "Re-run",
    attemptLabel: "Attempt",
    conclusions: { failure: "failure", success: "success", startup_failure: "startup_failure" },
    actions: {
      rerun: "Re-run failed jobs only",
      escalate: "Open an issue and notify",
      resolve: "Close the issue",
    },
    outcomes: {
      idle: "Press run to see what Argus Zero does with each attempt.",
      resolve: "It passed on a re-run. No one had to look.",
      escalate: "Still failing after the retries. An issue explains what happened.",
      escalateExcluded: "Excluded workflows are never re-run. An issue is opened right away.",
      escalateInvalid: "Re-running cannot fix an invalid workflow. An issue is opened immediately.",
    },
    issueTitle: "What the issue contains",
    issueIncludes: [
      "The failed steps of up to 5 jobs",
      "A category: network, rate limit, memory, disk, permissions, dependency installation, compilation, tests, lint or timeout",
      "A log excerpt with detected secrets redacted",
      "The skipped jobs",
      "With AI_EXPLAIN=true: a probable cause, the evidence and suggested steps",
    ],
    footnote: "cancelled and skipped runs are ignored. A later success closes the issue.",
  },
  how: {
    eyebrow: "How it works",
    title: "One Node.js process. GitHub keeps the state.",
    lead: "GitHub sends signed webhooks, Argus Zero verifies them with HMAC and runs its rules in memory. Results go back to GitHub as checks, comments and issues.",
    nodes: {
      github: { title: "GitHub", subtitle: "signed webhooks" },
      server: { title: "Argus Zero", subtitle: "single Node.js process" },
      rules: { title: "Rules engine", subtitle: "runs in memory" },
      osv: { title: "OSV.dev", subtitle: "dependency advisories" },
      claude: { title: "Claude API", subtitle: "AI features" },
      outputs: { title: "Check runs, PR comments, issues", subtitle: "written back to GitHub" },
      notify: { title: "Slack or any webhook", subtitle: "alert titles and links" },
    },
    optional: "optional",
    stateTitle: "No database",
    stateBody:
      "Every issue and comment carries a hidden marker, so Argus Zero updates what it already opened instead of creating duplicates, and only trusts markers written by a bot.",
    eventsTitle: "Events it listens to",
    events: [
      { event: "pull_request", handler: "Review, the Argus Zero check, and the merge policy" },
      {
        event: "push",
        handler: "Argus Zero / push check, history secrets, direct and forced pushes",
      },
      { event: "workflow_run", handler: "Retry, escalate or close" },
      {
        event: "repository · member · deploy_key · rulesets",
        handler: "Administrative security alerts",
      },
      { event: "*_alert", handler: "Dependabot, secret scanning and code scanning alerts" },
    ],
  },
  safety: {
    eyebrow: "Security and privacy",
    title: "Built so a stolen key cannot rewrite your code.",
    lead: "The bot itself is the most sensitive piece, so it asks for as little as possible. Almost everything is read-only, and nothing is stored.",
    cannotTitle: "What it can never do",
    cannot: ["Change code", "Merge pull requests", "Edit repository settings"],
    cannotNote:
      "If someone stole the bot's private key, they still could not rewrite your code, merge a pull request or touch your settings. The key is the most sensitive asset: keep it out of the repository and rotate it if in doubt.",
    writeTitle: "Write access (the minimum to act)",
    write: [
      { name: "Actions", use: "Read logs, re-run failed jobs" },
      { name: "Checks", use: "Publish the check" },
      { name: "Issues", use: "Alerts, the PR comment, labels" },
    ],
    readTitle: "Read-only access",
    read: [
      { name: "Metadata, Contents, Pull requests", use: "Review code" },
      { name: "Administration", use: "Audit protections and deploy keys" },
      { name: "Webhooks", use: "Audit webhooks" },
      { name: "Security alerts", use: "Dependabot, secret scanning, code scanning" },
      { name: "Members (organization)", use: "Notice new collaborators" },
    ],
    leavesTitle: "What leaves your server",
    leaves: [
      { what: "Package names and versions", where: "OSV.dev (except private prefixes)" },
      { what: "Alert titles and links", where: "Your notification webhook" },
      { what: "Redacted code or logs", where: "Claude API, only if you enable it" },
    ],
    alertsTitle: "Where security details are written",
    alerts: [
      "In ALERTS_REPO, if it is set and private.",
      "Otherwise in the affected repository, only if it is private.",
      "Otherwise nowhere: it logs the alert and asks you to configure ALERTS_REPO.",
    ],
  },
  ai: {
    eyebrow: "AI features",
    title: "Optional, and off until you turn them on.",
    lead: "The rules engine needs no AI. Three optional features use the Anthropic API with your own key, and are billed to your account.",
    offBadge: "Off by default",
    features: [
      {
        title: "Deep review",
        description:
          "Looks for injections, broken authorization, data leaks, backdoors, race conditions and removed security controls. A second pass tries to refute each finding to cut false positives.",
      },
      {
        title: "Quality suggestions",
        description: "Proposes how to split, deduplicate and simplify oversized or repeated code.",
      },
      {
        title: "Failure explanation",
        description: "Reads the log excerpt of a failed workflow and explains the likely cause.",
      },
    ],
    warning:
      "Turning these on sends code or logs to the Anthropic API. Detected secrets are redacted first, on a best-effort basis, and the models are told to treat code and logs as untrusted.",
    unverified:
      "These features are covered by tests with a simulated API, but have not yet been verified against the live Claude API.",
  },
  start: {
    eyebrow: "Getting started",
    title: "Register the App, run one process.",
    lead: "You need Node.js 24 or newer, a server with a public HTTPS URL for webhooks, and permission to create a GitHub App in your organization or account.",
    steps: [
      {
        title: "Register the GitHub App",
        description:
          "Settings → Developer settings → GitHub Apps → New. Point the webhook to https://YOUR-HOST/api/github/webhooks with a long random secret, grant the permissions above, generate a private key and install it on the repositories to watch.",
      },
      {
        title: "Create a private alerts repository",
        description:
          "Install the App on it too. Strongly recommended, and required if you watch public repositories.",
      },
      {
        title: "Configure and run",
        description:
          "Copy .env.example to .env, fill in APP_ID, PRIVATE_KEY_PATH and WEBHOOK_SECRET, then install, build and start.",
      },
      {
        title: "Make the check required",
        description:
          "In each repository: Settings → Rules → Rulesets. Require a pull request with at least 1 approval and add Argus Zero as a required status check.",
      },
    ],
    requiredTitle: "Without step 4 it only warns",
    requiredBody:
      "A red check that is not required cannot stop a merge. Argus Zero can only prevent what the ruleset lets it prevent.",
    tryTitle: "Try it before exposing a server",
    tryBody:
      "The audit needs no public URL, so it is the quickest way to see Argus Zero work. It still reads WEBHOOK_SECRET, so set any value.",
    configTitle: "Per-repository settings",
    configBody:
      "Optional file .github/argus-zero.yml, always read from the default branch. An unknown key or invalid value makes it log the error and use the safe defaults.",
    requirementsTitle: "Requirements",
    requirements: [
      "Node.js 24 or newer",
      "A server with a public HTTPS URL",
      "Permission to create a GitHub App",
    ],
    copy: "Copy",
    copied: "Copied",
  },
  limits: {
    eyebrow: "Honest limits",
    title: "A green check means “found nothing”, not “safe”.",
    lead: "No tool guarantees full security. These are the limits Argus Zero documents about itself.",
    items: [
      "Expect false positives and attacks it misses. Use it together with CodeQL, secret scanning, Dependabot and human review.",
      "It watches GitHub repositories, not servers, databases or running applications. It finds code that would allow brute force but cannot see or stop an attack in progress.",
      "Merges without review are reported after they happen. Preventing them requires the ruleset.",
      "If the process restarts mid-review, that check stays pending until the next push. GitHub does not redeliver missed webhooks automatically.",
      "The audit downloads file by file and can hit API limits in very large organizations. Files over 1 MB (20 MB for lockfiles) are skipped and reported.",
      "Secret redaction before AI requests is best effort. Server logs are currently written in Spanish.",
    ],
    status: {
      title: "Version 1.0.0",
      body: "The first stable release is published on GitHub. It ships as source code, not as an installer or a hosted service: you build it and run it on your own server.",
    },
  },
  faq: {
    eyebrow: "Questions",
    title: "Before you install it.",
    lead: "Short answers first, with the detail underneath. Everything here comes from the project's own documentation.",
    groups: [
      {
        label: "The project",
        items: [
          {
            question: "Is Argus Zero part of Looma One?",
            answer:
              "Yes. It is part of Looma One, published under its own name that does not carry the Looma brand.",
            points: [
              "Same team: it is built and maintained by Boxode, like the rest of the suite.",
              "Same principles: open source under Apache 2.0, and honest about what it cannot do.",
              "Its own identity: the Argus Zero name and logo are not covered by the Apache license.",
              "Its own runtime: it runs as a service on your server, not inside the Looma desktop app.",
            ],
          },
          {
            question: "Is it a hosted service?",
            answer: "No. You host it yourself, on your own server.",
            points: [
              "A single Node.js 24+ process with a public HTTPS URL for GitHub's webhooks.",
              "No database: GitHub keeps the state (checks, issues and run attempts).",
              "Published as source code. You build it and run it on your own server.",
            ],
          },
          {
            question: "Does it cost anything?",
            answer:
              "The software is free under Apache 2.0. You only pay for what you choose to run it on.",
            points: [
              "Your own server, wherever you decide to host it.",
              "Anthropic API usage on your own account, only if you turn on the optional AI features.",
            ],
          },
        ],
      },
      {
        label: "Trust and data",
        items: [
          {
            question: "Does it replace CodeQL, secret scanning or Dependabot?",
            answer: "No. It complements them and human review; it does not replace any of them.",
            points: [
              "It reads their alerts: Dependabot, secret scanning and code scanning.",
              "It adds checks aimed at supply-chain tricks, such as risky workflows, look-alike package names and invisible Unicode.",
              "A green check means it found nothing, not that the change is safe.",
            ],
          },
          {
            question: "Does it store my code?",
            answer: "No. Analysis happens in memory and there is no database.",
            points: [
              "Package names and versions go to OSV.dev, except the private prefixes you configure.",
              "Redacted code or logs go to the Claude API only if you enable the AI features.",
              "Security details are never written to a public repository.",
            ],
          },
          {
            question: "Can it merge or change my code?",
            answer: "No. It has no write access to contents, pull requests or settings.",
            points: [
              "Its only write permissions are Actions, Checks and Issues.",
              "If its private key were stolen, an attacker still could not rewrite code or merge.",
              "Settings are always read from the default branch, so a pull request cannot switch off its own review.",
            ],
          },
        ],
      },
      {
        label: "Day to day",
        items: [
          {
            question: "Can it block a merge?",
            answer: "Only if you make the Argus Zero check required in a repository ruleset.",
            points: [
              "Without that step it warns, but it cannot stop a merge.",
              "A high finding turns the check red; medium is neutral; low is informational.",
              "With STRICT=true it also blocks when part of a change could not be reviewed.",
            ],
          },
          {
            question: "Which languages does it publish in?",
            answer: "English by default, with Spanish as an option.",
            points: [
              "Set ARGUS_LANGUAGE on the server, or language in .github/argus-zero.yml per repository.",
              "Issue and PR labels are always in English so they stay consistent.",
              "Server logs are currently written in Spanish.",
            ],
          },
        ],
      },
    ],
  },
  cta: {
    eyebrow: "Argus Zero",
    title: "Let something that never tires read the diff first.",
    accent: "never tires",
    subtitle:
      "Open source under Apache 2.0, self-hosted, and honest about what it cannot see. Read the code before you trust it.",
    code: "ARGUS_ZERO · ONE PROCESS · NO DATABASE",
    primary: "View on GitHub",
    secondary: "Back to Looma One",
    ledger: [
      { label: "License", value: "Apache 2.0" },
      { label: "Runtime", value: "Node.js 24+" },
      { label: "Hosting", value: "Your own server" },
      { label: "AI", value: "Optional, off by default" },
    ],
  },
};
