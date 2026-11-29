import { makeAutoObservable } from 'mobx';
import { projects, uiText } from '../data/mockPortfolioData';
import type { Language, Project, ProjectFilter, Theme, UiText } from '../types/portfolio';

const LANGUAGE_KEY = 'portfolio.language';
// index.html의 초기 테마 스크립트와 동일한 key를 사용한다.
const THEME_KEY = 'portfolio.theme';
const TOAST_DURATION_MS = 3000;

export type ToastTone = 'success' | 'error';

export interface Toast {
  messageKey: keyof UiText['toast'];
  tone: ToastTone;
}

// private window 등에서 storage 접근이 예외를 던질 수 있다. 설정 저장은 실패해도 동작에 영향이 없다.
function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Failed to persist "${key}"`, error);
  }
}

function initialLanguage(): Language {
  const stored = readStorage(LANGUAGE_KEY);
  if (stored === 'ko' || stored === 'en') return stored;
  return navigator.language.startsWith('ko') ? 'ko' : 'en';
}

function initialTheme(): Theme {
  const stored = readStorage(THEME_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export class PortfolioStore {
  language: Language = initialLanguage();
  theme: Theme = initialTheme();
  projectFilter: ProjectFilter = 'all';
  selectedProjectId: string | null = null;
  toast: Toast | null = null;

  private toastTimer: number | undefined = undefined;

  constructor() {
    makeAutoObservable<PortfolioStore, 'toastTimer'>(this, { toastTimer: false }, { autoBind: true });
  }

  get text(): UiText {
    return uiText[this.language];
  }

  get filteredProjects(): readonly Project[] {
    if (this.projectFilter === 'all') return projects;
    return projects.filter((project) => project.category === this.projectFilter);
  }

  get selectedProject(): Project | null {
    return projects.find((project) => project.id === this.selectedProjectId) ?? null;
  }

  toggleLanguage(): void {
    this.language = this.language === 'ko' ? 'en' : 'ko';
    writeStorage(LANGUAGE_KEY, this.language);
  }

  // 사용자가 직접 바꾼 경우에만 저장해, 그 전까지는 OS 설정을 따르게 한다.
  toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    writeStorage(THEME_KEY, this.theme);
  }

  setProjectFilter(filter: ProjectFilter): void {
    this.projectFilter = filter;
  }

  openProject(id: string): void {
    this.selectedProjectId = id;
  }

  closeProject(): void {
    this.selectedProjectId = null;
  }

  showToast(messageKey: Toast['messageKey'], tone: ToastTone = 'success'): void {
    window.clearTimeout(this.toastTimer);
    this.toast = { messageKey, tone };
    this.toastTimer = window.setTimeout(this.hideToast, TOAST_DURATION_MS);
  }

  hideToast(): void {
    window.clearTimeout(this.toastTimer);
    this.toast = null;
  }
}

export const portfolioStore = new PortfolioStore();
