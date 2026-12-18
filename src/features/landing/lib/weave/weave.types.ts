export type Lang = "es" | "en";

export type DomainId =
  | "software"
  | "event"
  | "education"
  | "food"
  | "health"
  | "commerce"
  | "finance"
  | "creative"
  | "realestate"
  | "general";

export interface TopicContext {
  rawPrompt: string;
  normalized: string;
  lang: Lang;
  title: string;
  slug: string;
  currency: string;
  horizon: string;
  domain: DomainId;
}
