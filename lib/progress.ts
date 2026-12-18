/* ═══════════════════════════════════════════════════════════════
   진도 — 24수 수업에서 어디까지 했는지, 언제 썼는지.
   전부 저장된 기록(writings·drillLogs)에서 계산한다. 따로 저장하는 상태는 없다.
═══════════════════════════════════════════════════════════════ */
import type { DB, WritingEntry } from './db';
import { CHAPTERS, ALL_SU, TOTAL_SU, chapterOf, type Chapter, type Su, type Dim } from './curriculum';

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

/* ── 수 진도 ── */
export interface SuProgress { su: Su; steps: Record<Step, boolean>; done: boolean }
const noSteps = (): Record<Step, boolean> => ({ warmup: false, write: false, revise: false });

function progressMap(db: DB): Map<number, SuProgress> {
  const m = new Map<number, SuProgress>();
  for (const su of ALL_SU) m.set(su.n, { su, steps: noSteps(), done: false });
  const mark = (n: number | undefined, step: Step) => {
    const p = n ? m.get(n) : undefined; if (!p) return;
    p.steps[step] = true;
    p.done = p.steps.warmup && p.steps.write && p.steps.revise;
  };
  (db.drillLogs ?? []).forEach(d => { if (d.step && STEPS.includes(d.step)) mark(d.su, d.step); });
  db.writings.forEach(w => mark(w.su, 'write'));
  return m;
}

export interface ChapterView { ch: Chapter; sus: SuProgress[]; doneCount: number }
export interface Progress {
  chapters: ChapterView[];
  /** 다음에 배울 수 (모두 마쳤으면 null) */
  current: SuProgress | null;
  doneCount: number;
}
export function progress(db: DB): Progress {
  const m = progressMap(db);
  const chapters = CHAPTERS.map(ch => {
    const sus = ch.sus.map(s => m.get(s.n)!);
    return { ch, sus, doneCount: sus.filter(s => s.done).length };
  });
  const all = chapters.flatMap(c => c.sus);
  return { chapters, current: all.find(s => !s.done) ?? null, doneCount: all.filter(s => s.done).length };
}
export function suProgress(db: DB, n: number): SuProgress | null {
  return progressMap(db).get(n) ?? null;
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

export { TOTAL_SU, chapterOf };
