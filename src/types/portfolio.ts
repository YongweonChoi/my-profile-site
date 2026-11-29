export type Language = 'ko' | 'en';

export type Theme = 'light' | 'dark';

/** 모든 언어 값을 강제해 번역 누락을 컴파일 타임에 잡는다. */
export type Localized<T = string> = Readonly<Record<Language, T>>;

export type ProjectCategory = 'enterprise' | 'backend' | 'frontend';

export type ProjectFilter = ProjectCategory | 'all';

export interface Profile {
  name: Localized;
  role: Localized;
  headline: Localized;
  summary: Localized;
  careerStartYear: number;
  yearsOfExperience: number;
  email: string;
  githubUrl: string;
}

export interface Strength {
  id: string;
  title: Localized;
  description: Localized;
}

export interface CareerEntry {
  id: string;
  period: string;
  title: Localized;
  organization: Localized;
  /** 해당 시기에 설계한 아키텍처의 핵심 구성 요소 */
  architecture: readonly string[];
  description: Localized;
}

export interface TechLayer {
  id: 'frontend' | 'backend' | 'enterprise';
  name: Localized;
  description: Localized;
  skills: readonly string[];
}

export interface Project {
  id: string;
  category: ProjectCategory;
  period: string;
  title: Localized;
  summary: Localized;
  role: Localized;
  stack: readonly string[];
  problem: Localized;
  solution: Localized<readonly string[]>;
  impact: Localized<readonly string[]>;
}

export interface JournalLine {
  side: 'debit' | 'credit';
  account: Localized;
  amount: number;
}

export interface TraceStep {
  id: string;
  layer: string;
  action: Localized;
}

export interface PostingTrace {
  title: Localized;
  steps: readonly TraceStep[];
  lines: readonly JournalLine[];
}

export interface UiText {
  nav: { about: string; stack: string; projects: string; contact: string };
  actions: {
    viewProjects: string;
    contactMe: string;
    toDarkTheme: string;
    toLightTheme: string;
    switchLanguage: string;
    openMenu: string;
    closeMenu: string;
    close: string;
    copyEmail: string;
    viewDetail: string;
    sendMessage: string;
    sending: string;
  };
  hero: {
    experienceBadge: string;
    debit: string;
    credit: string;
    total: string;
    balanced: string;
    currency: string;
  };
  about: { title: string; timelineTitle: string };
  stack: { title: string };
  projects: {
    title: string;
    filterLabel: string;
    empty: string;
    filters: Record<ProjectFilter, string>;
    problem: string;
    solution: string;
    impact: string;
    role: string;
    period: string;
    stack: string;
  };
  contact: {
    title: string;
    description: string;
    github: string;
    name: string;
    email: string;
    message: string;
    demoNotice: string;
    required: string;
    invalidEmail: string;
  };
  toast: { emailCopied: string; copyFailed: string; messageSimulated: string };
  footer: { rights: string };
}
