import {
  BIMWIN_MODULES,
  POSTTEST_QUESTIONS,
  PRETEST_QUESTIONS,
  type BimwinModule,
  type Question,
} from '../data/bimwinData';

export type AppTab = 'home' | 'modules' | 'pretest' | 'posttest' | 'logs' | 'admin';

const MODULES_KEY = 'kua_gumukmas_modules_v1';
const PRETEST_KEY = 'kua_gumukmas_pretest_v1';
const POSTTEST_KEY = 'kua_gumukmas_posttest_v1';

export interface BimwinContentBundle {
  modules: BimwinModule[];
  pretestQuestions: Question[];
  posttestQuestions: Question[];
}

function isValidModule(item: unknown): item is BimwinModule {
  if (!item || typeof item !== 'object') return false;
  const m = item as Record<string, unknown>;
  return (
    typeof m.id === 'string' &&
    typeof m.title === 'string' &&
    typeof m.subtitle === 'string' &&
    typeof m.duration === 'string' &&
    typeof m.instructor === 'string' &&
    Array.isArray(m.summary) &&
    Array.isArray(m.keyTakeaways)
  );
}

function isValidQuestion(item: unknown): item is Question {
  if (!item || typeof item !== 'object') return false;
  const q = item as Record<string, unknown>;
  return (
    typeof q.id === 'number' &&
    typeof q.question === 'string' &&
    Array.isArray(q.options) &&
    q.options.length === 4 &&
    q.options.every((opt) => typeof opt === 'string') &&
    typeof q.correctAnswer === 'number' &&
    q.correctAnswer >= 0 &&
    q.correctAnswer < 4 &&
    typeof q.explanation === 'string' &&
    typeof q.category === 'string'
  );
}

function readList<T>(key: string, fallback: T[], validator: (item: unknown) => item is T): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every(validator)) {
      return parsed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function loadModules(): BimwinModule[] {
  return readList(MODULES_KEY, BIMWIN_MODULES, isValidModule);
}

export function saveModules(modules: BimwinModule[]): void {
  localStorage.setItem(MODULES_KEY, JSON.stringify(modules));
}

export function resetModules(): BimwinModule[] {
  localStorage.removeItem(MODULES_KEY);
  return [...BIMWIN_MODULES];
}

export function loadPretestQuestions(): Question[] {
  return readList(PRETEST_KEY, PRETEST_QUESTIONS, isValidQuestion);
}

export function savePretestQuestions(questions: Question[]): void {
  localStorage.setItem(PRETEST_KEY, JSON.stringify(questions));
}

export function resetPretestQuestions(): Question[] {
  localStorage.removeItem(PRETEST_KEY);
  return [...PRETEST_QUESTIONS];
}

export function loadPosttestQuestions(): Question[] {
  return readList(POSTTEST_KEY, POSTTEST_QUESTIONS, isValidQuestion);
}

export function savePosttestQuestions(questions: Question[]): void {
  localStorage.setItem(POSTTEST_KEY, JSON.stringify(questions));
}

export function resetPosttestQuestions(): Question[] {
  localStorage.removeItem(POSTTEST_KEY);
  return [...POSTTEST_QUESTIONS];
}

export function parseContentBundle(rawJson: string): BimwinContentBundle | null {
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object') return null;
    const bundle = parsed as Record<string, unknown>;
    if (
      !Array.isArray(bundle.modules) ||
      !bundle.modules.every(isValidModule) ||
      !Array.isArray(bundle.pretestQuestions) ||
      !bundle.pretestQuestions.every(isValidQuestion) ||
      !Array.isArray(bundle.posttestQuestions) ||
      !bundle.posttestQuestions.every(isValidQuestion)
    ) {
      return null;
    }
    return {
      modules: bundle.modules,
      pretestQuestions: bundle.pretestQuestions,
      posttestQuestions: bundle.posttestQuestions,
    };
  } catch {
    return null;
  }
}
