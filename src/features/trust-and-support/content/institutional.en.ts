import type { FaqCategory, FaqEntry, InstitutionalLink, LegalSection } from "./institutional";

export const INSTITUTIONAL_ROUTES_EN: InstitutionalLink[] = [
  {
    id: "faq",
    indexTag: "01",
    label: "Frequently asked questions",
    href: "/faq",
    subtitle: "Enterprise, technical, security, AI, and billing documentation.",
  },
  {
    id: "privacy",
    indexTag: "02",
    label: "Privacy notice",
    href: "/privacy",
    subtitle: "GDPR/CCPA/LFPDPPP-aligned data governance, AI isolation, and local processing.",
  },
  {
    id: "terms",
    indexTag: "03",
    label: "Terms of service",
    href: "/terms",
    subtitle: "Binding legal terms, IP ownership, AI/MCP liability, billing, and compliance.",
  },
  {
    id: "contact",
    indexTag: "04",
    label: "Contact on Discord",
    href: "/contact",
    subtitle: "Direct real-time support, engineering triage, and legal/privacy inquiries.",
  },
];

export const FAQ_CATEGORIES_EN: Array<{ id: FaqCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI, Privacy & MCP" },
  { id: "suite", label: "Memory & Suite" },
  { id: "desktop", label: "Offline Desktop & Rust" },
  { id: "formats", label: "Compatibility & Security" },
  { id: "billing", label: "Billing, Credits & Legal" },
];

export const FAQ_ENTRIES_EN: FaqEntry[] = [
  {
    id: "entrenamiento-modelos",
    category: "ai",
    categoryLabel: "AI, Privacy & MCP",
    question:
      "Does Looma One ever use customer documents, prompts, or outputs to train public AI models?",
    answer:
      "Never. Customer documents, spreadsheets, presentations, PDFs, prompts, and generated outputs are processed exclusively to fulfill user-initiated actions and maintain workspace-scoped Shared AI Memory. Looma One does not sell customer data, does not share workspace content with advertisers, and maintains zero-training contractual commitments with cloud inference sub-processors.",
  },
  {
    id: "ia-local-byok-nube",
    category: "ai",
    categoryLabel: "AI, Privacy & MCP",
    question:
      "What is the operational and privacy difference between Built-in Local AI, BYOK, and Looma Cloud Credits?",
    answer:
      "Built-in Local AI runs directly on your machine (127.0.0.1) using hardware-matched models so zero bytes leave your network. BYOK (Bring Your Own Key) routes requests directly to your own provider account (Google Gemini, Anthropic Claude, OpenAI, Grok, or FAL) governed by your agreement with that provider. Looma Cloud Credits run on managed, zero-retention cloud pipelines shared across the office suite and Looma Studio.",
  },
  {
    id: "protocolo-mcp-seguridad",
    category: "ai",
    categoryLabel: "AI, Privacy & MCP",
    question:
      "How does Model Context Protocol (MCP) integration work and who governs third-party MCP servers?",
    answer:
      "Looma Docs supports native MCP connections over HTTP and stdio so inline suggestions and document workflows can query external tools or internal repositories. Because MCP servers are configured and authorized by the user or organization, data transmitted to a third-party MCP server is governed by that server's own security posture and privacy policy. Organizations should only register vetted internal or trusted MCP endpoints.",
  },
  {
    id: "responsabilidad-salidas-ia",
    category: "ai",
    categoryLabel: "AI, Privacy & MCP",
    question: "Should AI-generated text, formulas, or legal clauses be reviewed before formal use?",
    answer:
      "Yes. Generative AI models are probabilistic systems that can occasionally produce inaccuracies or outdated assumptions. Looma One surfaces edits via transparent inline diffs and auditable spreadsheet formulas specifically so qualified humans remain the final decision-makers—especially for legal contracts, tax filings, financial reporting, or regulated publications.",
  },
  {
    id: "looma-studio",
    category: "ai",
    categoryLabel: "AI, Privacy & MCP",
    question:
      "How does Looma Studio (AI Image, Video & Photo Editing) integrate with the office suite?",
    answer:
      "Looma Studio shares the same workspace asset pipeline and cloud credit pool as Looma One. High-resolution renders, vector splits, background cutouts, and AI video sequences created in Studio can be dropped straight into Looma Docs and Looma Slides without external file conversions.",
  },
  {
    id: "memoria-compartida",
    category: "suite",
    categoryLabel: "Memory & Suite",
    question:
      "How does Shared AI Memory keep Docs, Sheets, and Slides synchronized without cross-tenant leakage?",
    answer:
      "Shared AI Memory operates strictly within explicit project boundaries inside your isolated workspace. When you link a Sheets range to a Docs summary or Slides KPI card, updates propagate deterministically only across authorized files in that project—never across unrelated workspaces or external tenants.",
  },
  {
    id: "una-instruccion-tres-apps",
    category: "suite",
    categoryLabel: "Memory & Suite",
    question:
      "Can a single instruction generate a cohesive document, financial model, and presentation?",
    answer:
      "Yes. From the launch console, a single brief synthesizes a structured narrative in Looma Docs (.ldoc), auditable tables and formulas in Looma Sheets (.lsht), and a synchronized 16:9 deck in Looma Slides (.lsld) sharing consistent figures from the outset.",
  },
  {
    id: "colaboracion-vivo",
    category: "suite",
    categoryLabel: "Memory & Suite",
    question:
      "How does real-time multiplayer collaboration handle concurrent edits and permissions?",
    answer:
      "Collaborators edit documents and cells simultaneously with named presence cursors, active cell indicators, and deterministic state reconciliation. Workspace owners control explicit invitation permissions so confidential files remain restricted to authorized members.",
  },
  {
    id: "arquitectura-rust-tauri",
    category: "desktop",
    categoryLabel: "Offline Desktop & Rust",
    question: "Why is Looma One built with Rust and Tauri v2 instead of Electron?",
    answer:
      "Electron bundles a full Chromium runtime per application, driving high memory consumption and large binaries. Looma One pairs the native OS WebView with a compiled Rust backend (Tauri v2), delivering instant startup, low RAM footprint, native OS file dialogs (rfd), system font & printer discovery, and verifiable SHA-256 installers.",
  },
  {
    id: "motor-docx-rust",
    category: "desktop",
    categoryLabel: "Offline Desktop & Rust",
    question: "How does Looma Docs achieve 1:1 .docx fidelity offline?",
    answer:
      "Looma Docs implements a native Rust OpenXML pipeline (roxmltree + zip + ttf-parser) that parses document styles, themes, tables, vector drawings, and true system TrueType font metrics directly into a 2D paginated display list—eliminating the layout drift common in browser-only HTML editors.",
  },
  {
    id: "windows-offline",
    category: "desktop",
    categoryLabel: "Offline Desktop & Rust",
    question: "What happens if internet connectivity drops while working on Looma One?",
    answer:
      "Editing continues uninterrupted. Files opened from local disk remain stored locally with automatic draft recovery, native Rust spellcheck and word analytics, and an ordered sync queue that reconciles changes cleanly once connectivity returns.",
  },
  {
    id: "formatos-compatibles",
    category: "formats",
    categoryLabel: "Compatibility & Security",
    question: "Which industry-standard and open formats are supported for import and export?",
    answer:
      "Looma One supports bidirectional import and export for .docx, .xlsx, .pptx, .pdf (including PDF/A-2B archival export), and .csv, alongside open linked workspace formats (.ldoc, .lsht, .lsld) that preserve live cross-app references without vendor lock-in.",
  },
  {
    id: "macros-terceros",
    category: "formats",
    categoryLabel: "Compatibility & Security",
    question: "Why are legacy third-party Office macros (VBA) disabled by design?",
    answer:
      "Legacy binary macros represent one of the highest-risk malware and ransomware vectors in enterprise document workflows. To protect user devices and maintain deterministic cross-platform behavior, Looma One intentionally does not execute third-party VBA or ActiveX scripts.",
  },
  {
    id: "pdf-censura-permanente",
    category: "formats",
    categoryLabel: "Compatibility & Security",
    question: "Is redaction in Looma PDF truly permanent or just a visual overlay?",
    answer:
      "Redaction in Looma PDF is cryptographically destructive: it strips the underlying text glyphs and metadata objects from the PDF document tree before saving, ensuring sensitive identifiers cannot be copied, searched, or recovered by third-party tools.",
  },
  {
    id: "creditos-ia",
    category: "billing",
    categoryLabel: "Billing, Credits & Legal",
    question:
      "Which operations consume cloud AI credits, and what happens if a cloud render fails?",
    answer:
      "Credits are consumed solely for cloud-hosted generative actions (cloud text synthesis, AI image/video generation, and AI photo editing). Manual editing, standard formulas, offline desktop work, Shared Memory linking, and BYOK/Local AI consume 0 credits. If a cloud render fails due to a server error, credits are refunded automatically at 100%.",
  },
  {
    id: "plan-gratuito-cancelacion",
    category: "billing",
    categoryLabel: "Billing, Credits & Legal",
    question: "What happens to my files if I cancel a paid subscription or stay on the Free tier?",
    answer:
      "You retain 100% ownership and uninterrupted access to your documents and the open-source core suite. Paid plans can be canceled anytime with zero penalty; monthly subscription credits remain usable through the end of the billing cycle, and any purchased one-time top-up packs never expire.",
  },
  {
    id: "propiedad-intelectual-comercial",
    category: "billing",
    categoryLabel: "Billing, Credits & Legal",
    question:
      "Do I own full commercial and intellectual property rights over content created in Looma One?",
    answer:
      "Yes. As detailed in our Terms of Service, you retain 100% ownership of your inputs, documents, financial models, presentations, and generated deliverables (subject to applicable copyright law and any third-party rights in materials you upload).",
  },
  {
    id: "soporte-cumplimiento-discord",
    category: "billing",
    categoryLabel: "Billing, Credits & Legal",
    question:
      "How do I request data deletion, security disclosures, or Enterprise governance terms?",
    answer:
      "All technical support, bug reports, security disclosures, privacy/deletion requests, and Enterprise deployment inquiries are handled directly through our official Discord channels (including private ticket threads) accessible from the /contact page.",
  },
];

export const PRIVACY_SECTIONS_EN: LegalSection[] = [
  {
    id: "scope",
    index: "01",
    title: "Data Controller, Scope & Regulatory Alignment",
    paragraphs: [
      "This Privacy Notice governs the collection, processing, storage, and protection of personal and operational data by Looma One ('Looma', 'we', 'our') across our web platform (getlooma.one), native desktop applications (Looma One Launcher, Looma Docs, Looma Sheets, Looma Slides, and Looma PDF built on Rust + Tauri v2), Shared AI Memory services, Looma Studio cloud media pipelines, and official support channels.",
      "Our privacy program is engineered around data minimization, purpose limitation, and local-first sovereignty, aligned with core principles of the EU General Data Protection Regulation (GDPR), the California Consumer Privacy Act / CPRA (CCPA), and Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).",
    ],
  },
  {
    id: "data-processed",
    index: "02",
    title: "Categories of Personal & Operational Data Processed",
    paragraphs: [
      "Depending on whether you use Looma strictly offline on desktop or with cloud-synchronized services, we process only the categories strictly required for the features you enable:",
    ],
    bullets: [
      "Account & Identity Data: display name, email or authentication identifier, workspace role, language preference (e.g., EN/ES), and active subscription tier.",
      "Workspace Content: documents (.ldoc/.docx), spreadsheets (.lsht/.xlsx/.csv), presentations (.lsld/.pptx), PDFs, prompts, and visual assets that you voluntarily create, import, or choose to synchronize to cloud storage.",
      "Billing & Transaction Metadata: subscription cycle, plan identifier, credit balance, top-up receipts, and tax/invoice details processed via PCI-compliant payment processors (Looma does not store raw payment card numbers).",
      "Minimal Operational & Security Logs: IP-derived rate-limiting counters, crash/error diagnostics, and sync reconciliation timestamps strictly needed to prevent abuse and preserve data integrity.",
      "Support & Community Communications: technical reports, screenshots, or privacy requests you voluntarily submit inside our official Discord channels.",
    ],
  },
  {
    id: "legal-bases",
    index: "03",
    title: "Legal Bases & Purposes of Processing",
    paragraphs: ["We process personal data exclusively where a valid legal basis applies:"],
    bullets: [
      "Performance of a Contract: delivering the office suite, synchronizing files across web and desktop, calculating cloud AI credit consumption, and providing technical support.",
      "Legitimate Interests: defending platform availability, enforcing anti-abuse rate limits, verifying installer integrity (SHA-256), and fixing critical software defects without invasive profiling.",
      "Explicit Consent: optional telemetry, optional cloud synchronization of local files, or marketing/community communications where expressly requested.",
      "Legal Obligation: complying with applicable tax, accounting, fraud-prevention, or binding judicial/regulatory orders.",
    ],
  },
  {
    id: "ai-policy",
    index: "04",
    title: "Artificial Intelligence Processing, Zero-Training & Context Isolation",
    paragraphs: [
      "Looma One maintains a strict Zero-Training Policy: your documents, spreadsheets, slides, PDFs, prompts, and outputs are NEVER used to train, fine-tune, or evaluate public foundation models, nor are they sold or licensed to data brokers or advertising networks.",
      "When you invoke cloud AI features or Shared AI Memory, contextual retrieval is cryptographically and logically isolated to the explicitly authorized workspace and linked project files. Cloud inference sub-processors operate under zero-data-retention / non-training contractual terms.",
    ],
  },
  {
    id: "offline-desktop",
    index: "05",
    title: "Local-First Desktop Architecture, Built-In Local AI, BYOK & MCP",
    paragraphs: [
      "In Looma One (Looma One, Looma Docs, Looma Sheets, Looma Slides, and Looma PDF built with Rust + Tauri v2), local documents, draft recovery files, system font metrics, and local spellcheck dictionaries reside directly on your device storage and never leave your machine unless you explicitly enable cloud sync.",
      "Built-In Local AI runs inference locally on 127.0.0.1 using hardware-matched models with zero outbound prompt transmission. Conversely, if you voluntarily configure Bring Your Own Key (BYOK) providers (such as OpenAI, Google Gemini, Anthropic Claude, Grok, or FAL) or connect third-party Model Context Protocol (MCP) servers over HTTP/stdio, requests sent to those external endpoints are governed directly by the privacy policies and terms of those third-party providers.",
      "Looma Docs contacts GitHub on its own to announce new versions (you can turn this off). Online spelling suggestions, off by default, send the flagged word and the previous one to the LanguageTool server you set, and synonym lookup sends the word to Wiktionary or FreeDictionaryAPI.com. Every connection is listed in the PRIVACY.md file of Looma Docs.",
    ],
  },
  {
    id: "cookies-storage",
    index: "06",
    title: "Cookies, Local Storage & Zero Ad-Tracking Policy",
    paragraphs: [
      "Looma One does not deploy third-party advertising cookies, cross-site behavioral trackers, or data-broker pixels.",
      "We use strictly necessary browser storage (such as the `looma-locale` preference cookie/localStorage key and essential session tokens) solely to remember your selected language (English or Spanish), preserve UI state, and secure authenticated requests.",
    ],
  },
  {
    id: "subprocessors-transfers",
    index: "07",
    title: "Sub-processors, Disclosure & International Data Transfers",
    paragraphs: [
      "We do not sell personal information. Limited operational data may be processed by vetted infrastructure sub-processors (cloud hosting, CDN distribution, payment processing, and zero-retention AI inference providers) bound by written confidentiality and data-processing obligations.",
      "Where data crosses international borders (for example, between the EEA, Latin America, and the United States), transfers rely on recognized legal safeguards such as Standard Contractual Clauses (SCCs) and strong end-to-end transport encryption.",
    ],
  },
  {
    id: "retention-deletion",
    index: "08",
    title: "Data Retention Schedules & Secure Erasure",
    paragraphs: [
      "We retain personal and workspace data only for as long as necessary to provide active services or satisfy mandatory legal obligations:",
    ],
    bullets: [
      "Local Desktop Files: controlled 100% by you on your local storage; deleting a file removes it from your disk according to your OS filesystem.",
      "Cloud Workspace Content: retained while your account remains active and purged upon user-initiated deletion or account closure, subject to rolling encrypted backup expiration windows (typically up to 30 days).",
      "Billing & Tax Records: retained for the statutory period required by applicable fiscal regulations.",
      "Transient Abuse/Rate-Limit Logs: rotated automatically in short memory/TTL windows (minutes to hours).",
    ],
  },
  {
    id: "security",
    index: "09",
    title: "Technical & Organizational Security Controls",
    paragraphs: [
      "We implement defense-in-depth safeguards designed to protect confidentiality, integrity, and availability:",
    ],
    bullets: [
      "Modern TLS 1.3 encryption in transit for all web, API, and desktop-sync communications.",
      "Strict logical tenant and workspace isolation with explicit role-based collaborator controls.",
      "Proactive disabling of legacy third-party Office macros (VBA/ActiveX) on imported files to neutralize common malware vectors.",
      "Cryptographically destructive PDF redaction and published SHA-256 checksums for official desktop installers.",
    ],
  },
  {
    id: "rights",
    index: "10",
    title: "Your Data Protection Rights (GDPR, CCPA/CPRA & LFPDPPP)",
    paragraphs: [
      "Depending on your jurisdiction, you have the right to exercise full control over your personal data without discrimination:",
    ],
    bullets: [
      "Access & Portability: obtain confirmation of processing and export your files anytime in open, standard formats (.docx, .xlsx, .pptx, .pdf, .csv).",
      "Rectification & Erasure: correct inaccurate account information or request permanent deletion of your account and cloud-synchronized copies.",
      "Restriction, Objection & Consent Withdrawal: limit non-essential processing, object to legitimate-interest processing, or withdraw prior consent at any time.",
      "No Sale / Opt-Out Confirmation: Looma One never sells or shares personal data for cross-context behavioral advertising.",
    ],
  },
  {
    id: "minors",
    index: "11",
    title: "Children's Privacy & Minimum Age",
    paragraphs: [
      "Looma One is not directed to children under 13 years of age (or under 16 where required by local law, such as certain EEA member states) without verifiable parental or institutional consent. If we learn that personal data from an underage individual was collected without valid authorization, we will promptly delete it.",
    ],
  },
  {
    id: "privacy-contact",
    index: "12",
    title: "Governance, Policy Revisions & Direct Privacy Channel",
    paragraphs: [
      "Material updates to this Privacy Notice will be published on this page with an updated revision date prior to taking effect. Continued use of cloud services after the effective date constitutes acknowledgment of the updated notice.",
      "To exercise any privacy right, request a Data Processing Addendum (DPA) for enterprise teams, or report a security vulnerability, open a private ticket directly with our team via our official Discord channel on the Contact page.",
    ],
  },
];

export const TERMS_SECTIONS_EN: LegalSection[] = [
  {
    id: "acceptance",
    index: "01",
    title: "Binding Agreement, Eligibility & Organizational Authority",
    paragraphs: [
      "These Terms of Service ('Terms') constitute a legally binding contract between you ('User', 'Customer', or 'you') and Looma One ('Looma', 'we', 'us') governing access to and use of the Looma One web platform (getlooma.one), native desktop software (Looma One Launcher, Looma Docs, Looma Sheets, Looma Slides, and Looma PDF built on Rust + Tauri v2), Shared AI Memory, Looma Studio, APIs, and associated documentation (collectively, the 'Services').",
      "By accessing, installing, or using any part of the Services, you represent that you have the legal capacity to enter into binding contracts. If you use the Services on behalf of a company, school, or other legal entity, you represent that you have authority to bind that entity to these Terms.",
    ],
  },
  {
    id: "service-architecture",
    index: "02",
    title: "Scope of Services & Open-Source Ecosystem",
    paragraphs: [
      "Looma One comprises (a) the free, open-source core office suite (Looma Docs, Looma Sheets, Looma Slides, Looma PDF, and offline Desktop clients), (b) optional cloud synchronization and Shared AI Memory, and (c) optional paid cloud compute tiers powering Looma Studio (AI image, video, and photo editing) and hosted AI actions.",
      "Open-source components distributed in our public repositories remain governed by their respective open-source licenses in addition to these Terms where you interact with Looma-hosted cloud infrastructure, trademarks, or official signed releases.",
    ],
  },
  {
    id: "accounts-security",
    index: "03",
    title: "Account Registration, Credentials & Workspace Administration",
    paragraphs: [
      "Where cloud features require an account, you agree to provide accurate information, safeguard your credentials and API keys, and promptly notify us of any unauthorized access. You are responsible for all activity occurring under your credentials and for managing collaborator permissions within workspaces you administer.",
    ],
  },
  {
    id: "ownership",
    index: "04",
    title: "Intellectual Property & 100% Customer Content Ownership",
    paragraphs: [
      "As between you and Looma, you retain 100% ownership of all intellectual property rights in and to all documents, spreadsheets, presentations, PDFs, prompts, datasets, and visual assets you upload, create, or generate using the Services ('Customer Content').",
      "You grant Looma only a limited, worldwide, royalty-free, non-exclusive operational license strictly necessary to host, store, transmit, render, back up, and process Customer Content solely to deliver the Services you request. This license terminates upon deletion of your Customer Content, subject to standard encrypted backup rotation. Looma retains all rights in its trademarks, brand lockups, proprietary cloud orchestration, and visual design system.",
    ],
  },
  {
    id: "license",
    index: "05",
    title: "Software License, Acceptable Use & Prohibited Conduct",
    paragraphs: [
      "Subject to compliance with these Terms, Looma grants you a personal or organizational, non-exclusive, revocable license to access the web platform and execute official Looma One binaries on devices under your control. You agree NOT to:",
    ],
    bullets: [
      "Use the Services or AI pipelines to generate, host, or distribute malware, unlawful content, CSAM, non-consensual intimate media, fraud, or material infringing third-party intellectual property or privacy rights.",
      "Circumvent rate limits, credit accounting, authentication controls, or security boundaries, or conduct abusive automated scraping against Looma endpoints.",
      "Redistribute tampered or unauthorized executables impersonating official Looma One, Looma Docs, Looma Sheets, Looma Slides, or Looma PDF releases.",
      "Interfere with, overload, or degrade service availability for other users.",
    ],
  },
  {
    id: "ai-byok-mcp",
    index: "06",
    title: "Artificial Intelligence Outputs, Human Verification, BYOK & MCP",
    paragraphs: [
      "AI features are assistive tools powered by probabilistic models. Outputs may occasionally contain factual errors, omissions, or unintended similarities to existing material. You are solely responsible for reviewing, auditing, and validating all AI-assisted text, financial formulas, legal clauses, and media before relying on or publishing them. Looma does not provide legal, medical, tax, or financial advice.",
      "If you enable Bring Your Own Key (BYOK) integrations or connect third-party Model Context Protocol (MCP) servers (HTTP/stdio), you assume full responsibility for API key security, provider billing, tool permissions, and compliance with those third-party providers' terms. Looma is not liable for outages, charges, or data handling performed by external BYOK or MCP endpoints.",
    ],
  },
  {
    id: "plans-credits",
    index: "07",
    title: "Plans, Billing, Cloud AI Credits, Top-Up Packs & Refunds",
    paragraphs: [
      "Core office editing, standard formulas, local offline desktop usage, Shared Memory linking, and BYOK/Local AI are provided at $0 with no mandatory subscription. Paid plans and top-up packs are billed in USD and governed by the following commercial rules:",
    ],
    bullets: [
      "Subscriptions renew automatically on a monthly or annual cycle unless canceled before the next renewal date; cancellation stops future charges with zero penalty.",
      "Monthly subscription credit allowances reset each billing cycle and do not roll over; one-time credit top-up packs never expire and are consumed only after monthly allowances.",
      "Failed Generation Protection: if a cloud image, video, or AI generation fails due to a Looma server error, the corresponding credits are refunded automatically at 100%.",
      "Prices exclude applicable local sales tax, VAT, or withholding taxes unless explicitly stated at checkout.",
    ],
  },
  {
    id: "compatibility",
    index: "08",
    title: "File Compatibility, Open Formats & Security Exclusion of Macros",
    paragraphs: [
      "Looma One supports open import and export across .docx, .xlsx, .pptx, .pdf, and .csv, backed on desktop by our native Rust OpenXML layout engine. While we engineer for high structural fidelity, minor visual differences may occur with proprietary third-party extensions or exotic fonts not installed on the target device.",
      "For security and cross-platform stability, legacy third-party macros (including VBA and ActiveX scripts) are intentionally disabled and never executed.",
    ],
  },
  {
    id: "availability",
    index: "09",
    title: "Service Availability, Offline Continuity & Product Evolution",
    paragraphs: [
      "We strive for high availability across our web and cloud infrastructure but do not guarantee uninterrupted, error-free cloud operation unless covered by a separate written Enterprise SLA. On Looma One, your local files remain accessible and editable offline during any network interruption.",
      "We may enhance, update, or discontinue specific cloud models or beta features over time, providing reasonable notice for material changes affecting paid plans.",
    ],
  },
  {
    id: "warranties-liability",
    index: "10",
    title: "Disclaimer of Warranties & Limitation of Liability",
    paragraphs: [
      "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICES ARE PROVIDED ON AN 'AS IS' AND 'AS AVAILABLE' BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY OF AI OUTPUTS, OR NON-INFRINGEMENT.",
      "TO THE MAXIMUM EXTENT PERMITTED BY LAW, LOOMA ONE AND ITS CONTRIBUTORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, GOODWILL, OR DATA. EXCEPT WHERE PROHIBITED BY LAW, LOOMA'S AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THESE TERMS SHALL NOT EXCEED THE GREATER OF (A) THE TOTAL FEES PAID BY YOU TO LOOMA IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM OR (B) ONE HUNDRED U.S. DOLLARS ($100 USD). NOTHING IN THESE TERMS EXCLUDES LIABILITY THAT CANNOT BE EXCLUDED UNDER MANDATORY CONSUMER PROTECTION LAW.",
    ],
  },
  {
    id: "indemnification-termination",
    index: "11",
    title: "Indemnification, Suspension & Termination",
    paragraphs: [
      "You agree to indemnify and hold harmless Looma One and its affiliates from third-party claims, damages, and reasonable legal expenses arising from (a) your unlawful Customer Content, (b) your violation of these Terms or applicable law, or (c) your unauthorized use of third-party BYOK or MCP services.",
      "You may stop using the Services or delete your account at any time. We may suspend or terminate access to cloud services immediately if required to prevent security threats, fraud, severe abuse, or legal violations. Upon termination, your local desktop files remain yours, and where legally permissible we provide reasonable opportunity to export cloud-stored deliverables.",
    ],
  },
  {
    id: "legal-contact",
    index: "12",
    title: "Amendments, Severability, Force Majeure & Direct Legal Contact",
    paragraphs: [
      "We may update these Terms to reflect legal, technical, or commercial developments, posting the revised effective date clearly on this page. If any provision is held invalid or unenforceable by a competent court, the remaining provisions remain in full force and effect. Neither party is liable for delays caused by force majeure events beyond reasonable control.",
      "Before initiating formal dispute proceedings, both parties agree to attempt good-faith informal resolution for at least thirty (30) days. All legal notices, Enterprise contract inquiries, and formal clarifications are handled directly via our official Discord legal channel accessible at /contact.",
    ],
  },
];

export const DISCORD_CONTACT_CONFIG_EN = {
  inviteUrl: process.env.NEXT_PUBLIC_DISCORD_URL ?? "https://discord.gg/looma-one",
  serverLabel: "discord.gg/looma-one",
  telemetry: "CONTACT // DIRECT DISCORD CHANNEL",
  headline: "Talk directly with the team on Discord.",
  subheadline:
    "No endless forms or lost tickets. Join the official server for real-time technical support, file bug reports, or legal/privacy inquiries in a direct thread.",
  channels: [
    {
      name: "#general-support",
      tag: "SUPPORT",
      accent: "#22D3EE",
      description:
        "Questions on web usage, Shared AI Memory links, accounts, and desktop setup on Windows & macOS.",
      sla: "Continuous team coverage",
    },
    {
      name: "#compatibility-and-bugs",
      tag: "ENGINEERING",
      accent: "#10B981",
      description:
        "Bug reports for .docx rendering, .xlsx formulas, .pptx decks, Rust engine, or offline sync.",
      sla: "Direct engineering triage",
    },
    {
      name: "#suite-suggestions",
      tag: "PRODUCT",
      accent: "#F43F5E",
      description:
        "Feature proposals for Docs, Sheets, Slides, Desktop, MCP integrations, and Looma Studio.",
      sla: "Open roadmap tracking",
    },
    {
      name: "#privacy-legal-and-teams",
      tag: "PRIVATE CHANNEL",
      accent: "#FFF4E0",
      description:
        "Privacy/ARCO/GDPR requests, data deletion, DPAs, press, partnerships, and enterprise deployments.",
      sla: "Private ticket inside Discord",
    },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Join the official server",
      detail: "Connect with your Discord account in one click from browser or desktop app.",
    },
    {
      step: "02",
      title: "Pick a channel or open a thread",
      detail: "Choose the right topic and attach screenshots or file context immediately.",
    },
    {
      step: "03",
      title: "Direct engineering response",
      detail: "Chat in real time with zero generic auto-replies or bounced emails.",
    },
  ],
} as const;
