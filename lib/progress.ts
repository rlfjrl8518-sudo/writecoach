/* ═══════════════════════════════════════════════════════════════
   진도 — 수업을 어디까지 했는지, 언제 썼는지.
   전부 저장된 기록(writings·drillLogs)에서 계산한다. 따로 저장하는 상태는 없다.
═══════════════════════════════════════════════════════════════ */
import type { DB, WritingEntry } from './db';
import type { Dim } from './curriculum';
import { LESSONS, type Lesson } from './lessons';

/* ── 날짜 (로컬 기준) ── */
export function dayKey(d: Date | string): string {
  const x = typeof d === 'string' ? new Date(d) : d;
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}
export const todayKey = () => dayKey(new Date());
export function addDays(key: string, n: number) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}
const wDay = (w: WritingEntry) => (w.date || dayKey(w.createdAt)).slice(0, 10);

/* ── 저장 형식 ── */
/** 수업의 단계: 고쳐 쓰기(warmup) · 한 편 쓰기(write) · 퇴고(revise) */
export type Step = 'warmup' | 'write' | 'revise';
export const STEPS: Step[] = ['warmup', 'write', 'revise'];
export interface DrillLog {
  id: number;
  drill: string;
  /** 0~10 평균 */
  avg: number;
  createdAt: string;
  su?: number;
  step?: Step;
  /** 수업 id (lib/lessons.ts) */
  lesson?: string;
  /** 써 보기에서 쓴 글과 받은 첨삭 */
  text?: string;
  feedback?: string;
}

/** 예전 버전(게임 요소가 있던 때)의 저장 상태. 지금은 쓰지 않지만 기기 간 동기화에서 지우지 않도록 형식만 남긴다. */
export interface GameState {
  name: string;
  look?: 'a' | 'b';
  cycle: number;
  cycleStart: string;
  seenScenes: string[];
  trials: { id: number; cycle: number; chapter: number; boss: string; writingId: number; passed: boolean; value: number; createdAt: string }[];
  letters: { week: string; text: string; createdAt: string; reply?: { text: string; at: string; writingId?: number } }[];
}
export const DEFAULT_GAME: GameState = { name: '', cycle: 1, cycleStart: '1970-01-01T00:00:00.000Z', seenScenes: [], trials: [], letters: [] };

/* ── 수업 진도 ── */
/** 예전 24수 번호 → 지금 수업 id (예전 기록도 마친 것으로 센다) */
const LEGACY_SU: Record<number, string> = {
  1: 'fact', 2: 'number', 3: 'sense', 4: 'narrow', 5: 'evidence', 6: 'body', 7: 'object', 8: 'cool',
  9: 'one-idea', 10: 'modifier', 11: 'subject', 12: 'rhythm', 13: 'my-metaphor', 14: 'both-feelings', 15: 'redefine', 16: 'seat',
  17: 'first-line', 18: 'center', 19: 'flow', 20: 'ending', 21: 'essay-fix', 22: 'us', 23: 'title', 24: 'voice',
};
/** 써 보기를 한 번이라도 한 수업 id */
export function doneLessons(db: DB): Set<string> {
  const s = new Set<string>();
  (db.drillLogs ?? []).forEach(d => {
    if (d.lesson) s.add(d.lesson);
    else if (d.su && LEGACY_SU[d.su]) s.add(LEGACY_SU[d.su]);
  });
  db.writings.forEach(w => { if (w.su && LEGACY_SU[w.su]) s.add(LEGACY_SU[w.su]); });
  return s;
}
export interface LessonProgress { done: Set<string>; current: Lesson | null; doneCount: number; total: number }
export function lessonProgress(db: DB): LessonProgress {
  const done = doneLessons(db);
  const known = LESSONS.filter(l => done.has(l.id));
  return { done, current: LESSONS.find(l => !done.has(l.id)) ?? null, doneCount: known.length, total: LESSONS.length };
}

/* ── 쓴 날 ── */
export function writtenDays(db: DB): Set<string> {
  const s = new Set<string>();
  db.writings.forEach(w => s.add(wDay(w)));
  (db.drillLogs ?? []).forEach(d => s.add(dayKey(d.createdAt)));
  return s;
}
export function wroteToday(db: DB): boolean {
  return writtenDays(db).has(todayKey());
}
/** 이번 달 쓴 날 수와 글자 수 */
export function monthSummary(db: DB, ym = todayKey().slice(0, 7)) {
  const days = Array.from(writtenDays(db)).filter(k => k.startsWith(ym)).length;
  const chars = db.writings.filter(w => wDay(w).startsWith(ym)).reduce((s, w) => s + w.text.length, 0);
  return { days, chars };
}

/* ── 약점 (최근 분석 10편) ── */
const DIMS: Dim[] = ['표현력', '전달력', '구체성', '논리성', '가독성'];
export function weakestDims(db: DB): { dim: Dim; avg: number }[] {
  const an = db.writings.filter(w => w.analysis?.score_breakdown).sort((a, b) => a.createdAt.localeCompare(b.createdAt)).slice(-10);
  if (!an.length) return [];
  return DIMS.map(d => ({ dim: d, avg: an.reduce((s, w) => s + (w.analysis!.score_breakdown[d] ?? 0), 0) / an.length }))
    .sort((a, b) => a.avg - b.avg);
}

