import type { GameState, DrillLog } from './progress';
export type WriteType = '묘사문' | '설명문' | '감상문' | '의견문' | '기사 리드' | '카피라이팅' | '에세이' | '스토리텔링';
export type CopyType = '브랜딩형' | '혜택 전달형' | '문제 제기형' | '위험 환기형' | '감성 공감형' | '행동 유도형' | '신뢰 확보형' | '정보 전달형' | '혼합형';

/* ── 문장 수집 전용 타입 ── */
export type SentenceType = '기사 리드' | '칼럼' | '에세이' | '소설' | 'SNS 게시글' | '기타';

export type CopyStructureType =
  '문제→해결' | '공감→제안' | '위험→대비' | '숫자→혜택' | '호기심→정보' |
  '질문→답변' | '증거→결론' | '반전→메시지' | '스토리→교훈' | '행동→보상';

export type CopyTechnique =
  '대조' | '반복' | '숫자' | '질문' | '명령' | '비유' |
  '스토리텔링' | '긴급성' | '희소성' | '공포' | '보상' | '사회적 증거';

export interface SemanticUnit { label: string; text: string; }

export interface SentenceExamples {
  sameStructure: string[];
  applied: string[];
  copyExamples: string[];
  descriptive: string[];
}

/* ── Writing ── */
export interface ScoreBreakdown {
  표현력: number; 전달력: number; 구체성: number; 논리성: number; 가독성: number;
}
export interface Expression { text: string; category: string; alternative: string[]; }

// legacy — only in old stored data
export interface SenseCount { 시각: number; 청각: number; 후각: number; 미각: number; 촉각: number; }
export type StructureType =
  '장소→대상' | '대상→상태' | '주체→행동' | '행동→결과' | '원인→결과' |
  '목표→행동' | '감상→설명' | '비교→결론' | '문제→원인' | '현상→해석';
export interface Structure { type: StructureType; example: string; }

export interface WritingAnalysis {
  score: number;
  score_breakdown: ScoreBreakdown;
  strengths: string[];
  weaknesses: string[];
  improvement_examples: string[];
  improvement_suggestions: string[];
  expressions: Expression[];
  // legacy compat — old saved data may have these
  repeated_words?: string[];
  structures?: Structure[];
  senses?: SenseCount;
}

export interface WeaknessSynthesis { title: string; explanation: string; suggestion: string; }
export interface StrengthSynthesis { title: string; explanation: string; }

export interface ProofreadResult {
  corrected: string;
  changes: { original: string; revised: string; reason: string }[];
}

export interface WritingEntry {
  id: number;
  date: string;
  type: WriteType;
  topic: string;
  text: string;
  status: '미분석' | '분석완료';
  analysis?: WritingAnalysis;
  /** 첨삭 결과 — 받으면 저장되어 다시 열어도 유지된다. "재첨삭"으로 덮어쓸 수 있다. */
  proofread?: ProofreadResult;
  /** 첨삭 받은 시각 — 일일 숙제·장 조건 집계용 */
  proofreadAt?: string;
  /** 시련(보스전)으로 쓴 글이면 'ch-<장 번호>' */
  trial?: string;
  /** 오늘의 수련 ③ 한 편 쓰기면 그 수 번호(1~24) */
  su?: number;
  /** 사진 글감으로 쓴 글이면 그 이미지(문집에 함께 싣는다) */
  imageUrl?: string;
  /** ④ 퇴고 — 직접 고친 글과 고친 이유(교정 노트). 원문 text는 그대로 둔다 */
  revised?: { text: string; note: string; at: string; feedback: string; improved: boolean; score?: number };
  createdAt: string;
}

/* ── Sentence Lab ── */
export interface SentenceAnalysis {
  // v4 — 새 분석 구조 (2026)
  sentenceRole?: string;        // 장면 묘사 | 대상 설명 | 행동 전개 | 감정 표현 | 분위기 형성 | 생각 전달 | 정보 전달
  expressionType?: string;      // 구체적 표현 | 추상적 표현 | 감각 표현 | 감정 표현 | 비유 표현 | 강조 표현
  expressionSense?: string;     // (감각 표현일 때) 시각 | 청각 | 후각 | 미각 | 촉각
  expressionEffect?: string;    // 독자에게 미치는 효과
  sentenceStrengths?: string;   // 강점
  sentenceImprovement?: string; // 개선 방향
  improvedExample?: string;     // 개선 예시 문장
  keyExpressions?: string[];
  // v3 legacy
  sentenceKind?: string;
  sentenceRoleDesc?: string;
  // v2 legacy
  structures?: StructureType[];
  copyStructures?: CopyStructureType[];
  roles?: string[];
  semanticBreakdown?: SemanticUnit[];
  copyTechniques?: CopyTechnique[];
  learningPoints?: string[];
  // v1 legacy
  structure?: StructureType;
  role?: string;
  deliveryMethod?: string;
  applicability?: string;
}

export interface SentenceEntry {
  id: number;
  source: string;
  sourceUrl?: string;
  sentence: string;
  memo?: string;
  type?: SentenceType;
  analysis?: SentenceAnalysis;
  examples?: SentenceExamples;
  createdAt: string;
}

/* ── Copy ── */
export interface CopyAnalysis {
  copyType?: string;
  mainTarget?: string;
  persuasionPoints?: string[];
  coreMessage?: string;
  expressionFeatures?: string[];
  analysisSummary?: string;
  hookStrength?: number;
  type?: CopyType;
  techniques?: string[];
  targetAudience?: string;
  improvement?: string;
}

export interface CopyEntry {
  id: number;
  copy: string;
  brand: string;
  source: string;
  sourceUrl?: string;
  memo?: string;
  analysis?: CopyAnalysis;
  createdAt: string;
}

/* ── Mission ── */
export interface MissionEvaluation {
  score: number;
  passed: boolean;
  feedback: string;
  strengths: string[];
  improvements: string[];
}
export interface Mission {
  id: number;
  title: string;
  description: string;
  type: 'writing' | 'expression' | 'sense' | 'copy' | 'structure';
  completed: boolean;
  createdAt: string;
  submission?: string;
  evaluation?: MissionEvaluation;
}

export interface ExpressionRecord { count: number; category: string; alternatives: string[]; }

/* ── Expression Lab(표현 사전) ── */
export type ExpressionCategory =
  '평가 표현' | '감정 표현' | '행동 표현' | '상태 표현' | '묘사 표현' |
  '시간 표현' | '공간 표현' | '비유 표현' | '설득 표현';
export type ExpressionSense = '시각' | '청각' | '후각' | '미각' | '촉각' | '복합 감각';
export type ExpressionLevel = '초급' | '중급' | '고급';
export type ExpressionUseContext = '묘사문' | '설명문' | '기사 리드' | '에세이' | '광고 카피' | 'SNS 글';

export interface DictResult {
  meaning: string;
  pos: string;
  examples: string[];
  synonyms: string[];
  related: string[];
}

export interface ExpressionAnalysis {
  easyMeaning: string;
  category: ExpressionCategory | '';
  sense: ExpressionSense | '';
  level: ExpressionLevel | '';
  useContexts: ExpressionUseContext[];
  similar: string[];
  opposite: string[];
  sampleSentences: { descriptive: string; explanatory: string; copy: string };
  mission: string;
}

export interface ExpressionLabEntry {
  id: number;
  text: string;
  dict?: DictResult;
  analysis?: ExpressionAnalysis;
  favorite: boolean;
  useCount: number;
  createdAt: string;
  lastStudiedAt?: string;
}

export interface ImageEntry {
  id: number;
  imageData: string;
  note: string;
  createdAt: string;
}

/* ── 책 읽기 기록 ── */
export type BookStatus = '읽는 중' | '완독' | '중단';

export interface Book {
  id: number;
  title: string;
  author?: string;
  status: BookStatus;
  startedAt: string;      // ISO date string, defaults to creation day
  finishedAt?: string;    // set when status becomes '완독'
  createdAt: string;
}

export interface BookNote {
  id: number;
  bookId: number;         // references Book.id
  date: string;           // ISO date string, the day this note was written
  progress?: string;      // free text, e.g. "120쪽까지" — do not force a numeric page field
  text: string;
  quote?: string;         // optional standout passage
  createdAt: string;
  order?: number;         // manual drag-and-drop order override; falls back to createdAt when absent
}

/* ── 연속 기록 (예전 버전 자료 — 지금은 쓰지 않지만 동기화 호환을 위해 남김) ── */
export interface Journey {
  lastWriteDate: string;
  streak: number;
  maxStreak: number;
  badges: string[];
}
export const DEFAULT_JOURNEY: Journey = { lastWriteDate: '', streak: 0, maxStreak: 0, badges: [] };

/* ── DB ── */
export interface DB {
  writings: WritingEntry[];
  sentences: SentenceEntry[];
  copies: CopyEntry[];
  expressions: Record<string, ExpressionRecord>;
  weaknesses: Record<string, number>;
  copyTypes: Record<string, number>;
  missions: Mission[];
  sentenceTypes: Record<string, number>;
  sentenceRoles: Record<string, number>;           // v4 새 필드
  sentenceExpressionTypes: Record<string, number>; // v4 새 필드
  images: ImageEntry[];
  expressionEntries: ExpressionLabEntry[];
  books: Book[];
  bookNotes: BookNote[];
  weaknessSynthesis: WeaknessSynthesis[];
  weaknessSynthesisAt: string;
  strengthSynthesis: StrengthSynthesis[];
  strengthSynthesisAt: string;
  journey: Journey;
  /** 예전 버전의 게임 상태 — 쓰지 않지만 동기화에서 지우지 않도록 남김 */
  game?: GameState;
  /** 글쓰기 도장 훈련 기록 */
  drillLogs?: DrillLog[];
  _deletedIds: number[];
  // legacy — 데이터 호환용, 더 이상 신규 기록 안 함
  structures: Record<string, number>;
  senses: Record<string, number>;
  sentenceStructures: Record<string, number>;
  sentenceCopyStructures: Record<string, number>;
}

const DB_KEY = 'wc_v2_data';
const EMPTY: DB = {
  writings: [], sentences: [], copies: [],
  expressions: {}, weaknesses: {}, copyTypes: {},
  missions: [],
  sentenceTypes: {}, sentenceRoles: {}, sentenceExpressionTypes: {},
  images: [],
  expressionEntries: [],
  books: [],
  bookNotes: [],
  weaknessSynthesis: [], weaknessSynthesisAt: '',
  strengthSynthesis: [], strengthSynthesisAt: '',
  journey: { ...DEFAULT_JOURNEY },
  drillLogs: [],
  _deletedIds: [],
  structures: {}, senses: {}, sentenceStructures: {}, sentenceCopyStructures: {},
};

/** 빠진 필드를 기본값으로 채운다 — 옛 버전·다른 기기에서 온 데이터도 안전하게 */
export function normalizeDB(raw: Partial<DB> | null | undefined): DB {
  return { ...EMPTY, ...(raw ?? {}), journey: { ...DEFAULT_JOURNEY, ...(raw?.journey ?? {}) } };
}
export function loadDB(): DB {
  if (typeof window === 'undefined') return { ...EMPTY };
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return { ...EMPTY };
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<DB>) };
  } catch { return { ...EMPTY }; }
}
/* ── 항목별 수정 시각(_u) — 기기 간 동기화에서 '나중에 고친 쪽'을 고르는 기준 ──
   저장 직전, 지금 저장돼 있는 판과 비교해 새로 생기거나 바뀐 항목에만 현재 시각을 찍는다. */
const STAMPED_COLLECTIONS = ['writings', 'sentences', 'copies', 'missions', 'images', 'expressionEntries', 'books', 'bookNotes', 'drillLogs'] as const;
const itemKey = (x: object) => JSON.stringify({ ...x, _u: undefined });
function stampChanges(db: DB) {
  let prev: Partial<DB> | null = null;
  try { prev = JSON.parse(localStorage.getItem(DB_KEY) || 'null'); } catch { /* */ }
  const now = Date.now();
  for (const c of STAMPED_COLLECTIONS) {
    const list = (db[c] ?? []) as unknown as ({ id: number; _u?: number })[];
    const before = new Map(((prev?.[c] ?? []) as unknown as ({ id: number })[]).map(x => [x.id, itemKey(x)]));
    for (const item of list) if (before.get(item.id) !== itemKey(item)) item._u = now;
  }
}
/** 사용자가 바꾼 내용을 저장 (수정 시각을 찍는다). 동기화 이벤트는 내지 않는다. */
export function saveDBLocal(db: DB) {
  if (typeof window !== 'undefined') stampChanges(db);
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}
/** 동기화로 합쳐진 결과를 저장 — 수정 시각을 새로 찍지 않는다 (lib/sync.ts 전용) */
export function saveDBMerged(db: DB) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
export function saveDB(db: DB) {
  saveDBLocal(db);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('db-saved', { detail: db }));
  }
}

const norm = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();

export function mergeExpressions(db: DB, exprs: Expression[]) {
  exprs.forEach(e => {
    if (!e.text) return;
    const k = norm(e.text);
    if (!db.expressions[k]) db.expressions[k] = { count: 0, category: e.category || '', alternatives: [] };
    db.expressions[k].count++;
    (e.alternative || []).forEach(a => {
      if (!db.expressions[k].alternatives.includes(a)) db.expressions[k].alternatives.push(a);
    });
  });
}
export function mergeWeaknesses(db: DB, list: string[]) {
  list.forEach(w => { if (w) db.weaknesses[norm(w)] = (db.weaknesses[norm(w)] || 0) + 1; });
}
export function mergeCopyType(db: DB, t: string) {
  if (t) db.copyTypes[t] = (db.copyTypes[t] || 0) + 1;
}
export function mergeSentenceType(db: DB, type: string) {
  if (type) db.sentenceTypes[type] = (db.sentenceTypes[type] || 0) + 1;
}
export function mergeSentenceRole(db: DB, role: string) {
  if (role) db.sentenceRoles[role] = (db.sentenceRoles[role] || 0) + 1;
}
export function mergeSentenceExpressionType(db: DB, type: string) {
  if (type) db.sentenceExpressionTypes[type] = (db.sentenceExpressionTypes[type] || 0) + 1;
}
export function mergeSentenceExpressions(db: DB, exprs: string[]) {
  exprs.forEach(e => {
    if (!e) return;
    const k = norm(e);
    if (!db.expressions[k]) db.expressions[k] = { count: 0, category: '표현', alternatives: [] };
    db.expressions[k].count++;
  });
}

export function getAnalyzedWritings(db: DB) { return db.writings.filter(w => w.analysis); }
export function getTotalChars(db: DB) {
  return db.writings.reduce((s, w) => s + w.text.length, 0);
}
export function getLast30DaysScores(db: DB) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  return getAnalyzedWritings(db)
    .filter(w => new Date(w.date) >= cutoff)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(w => ({ date: w.date.slice(5), score: w.analysis!.score, topic: w.topic || w.type }));
}
export function getMonthlyWritingStats(db: DB) {
  const map: Record<string, number[]> = {};
  getAnalyzedWritings(db).forEach(w => {
    const m = w.date.slice(0, 7);
    if (!map[m]) map[m] = [];
    map[m].push(w.analysis!.score);
  });
  return Object.keys(map).sort().map(m => ({
    month: m,
    avg: Math.round(map[m].reduce((a, b) => a + b, 0) / map[m].length),
    count: map[m].length,
  }));
}
export function getTopEntries(rec: Record<string, number>, n = 10) {
  return Object.entries(rec).sort((a, b) => b[1] - a[1]).slice(0, n);
}
export function getTopExpressions(db: DB, n = 10) {
  return Object.entries(db.expressions).sort((a, b) => b[1].count - a[1].count).slice(0, n);
}
export function getAvgScore(db: DB): number | null {
  const a = getAnalyzedWritings(db);
  if (!a.length) return null;
  return Math.round(a.reduce((s, w) => s + w.analysis!.score, 0) / a.length);
}

/* ── 책 읽기 기록 helpers ── */
export function getBookNotes(notes: BookNote[], bookId: number): BookNote[] {
  return notes
    .filter(n => n.bookId === bookId)
    .sort((a, b) => (a.order ?? Date.parse(a.createdAt)) - (b.order ?? Date.parse(b.createdAt)));
}

export interface MonthGroup<T> { key: string; label: string; items: T[]; }
export function groupByMonth<T>(items: T[], getDate: (item: T) => string): MonthGroup<T>[] {
  const map = new Map<string, T[]>();
  items.forEach(item => {
    const d = new Date(getDate(item));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(item);
  });
  return Array.from(map.entries()).map(([key, groupItems]) => {
    const [y, m] = key.split('-');
    return { key, label: `${y}년 ${Number(m)}월`, items: groupItems };
  });
}


export function computeDailyChars(writings: WritingEntry[]): number {
  const today = new Date().toISOString().slice(0, 10);
  return writings
    .filter(w => w.date === today || w.createdAt?.slice(0, 10) === today)
    .reduce((sum, w) => sum + w.text.length, 0);
}

const GAMIFICATION_KEY = 'wc_gamification';
export interface GamificationStore { dailyGoal: number; }
const GAMIFICATION_DEFAULTS: GamificationStore = { dailyGoal: 300 };

export function loadGamification(): GamificationStore {
  if (typeof window === 'undefined') return { ...GAMIFICATION_DEFAULTS };
  try {
    const s = JSON.parse(localStorage.getItem(GAMIFICATION_KEY) || 'null');
    return { ...GAMIFICATION_DEFAULTS, ...s };
  } catch { return { ...GAMIFICATION_DEFAULTS }; }
}
export function saveGamification(g: GamificationStore) {
  localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(g));
}

/* Settings */
const SETTINGS_KEY = 'wc_settings';
/** 2 = 서버 GCP(Vertex AI) 기본값 도입. 그 전 저장본(provider 'openai' 등)은 한 번 'gcp'로 옮긴다. */
const SETTINGS_VERSION = 2;
export const GCP_MODELS = [
  'gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.5-flash', 'gemini-3.1-pro-preview', 'gemini-3.1-flash-lite',
] as const;
export interface Settings {
  /** gcp = 서버 Vertex AI(키 불필요, 기본) · openai/gemini = 개인 API 키(BYOK) */
  provider: 'gcp' | 'openai' | 'gemini';
  gcpModel: string;
  apiKey: string;
  model: string;
  geminiApiKey: string;
  geminiModel: string;
  /** 선택 — 글쓰기 도장 사진을 Picsum(무작위) 대신 Unsplash(주제 검색)로 가져올 때 사용 */
  unsplashAccessKey: string;
  settingsVersion?: number;
}
const DEFAULTS: Settings = {
  provider: 'gcp', gcpModel: 'gemini-3.8-flash',
  apiKey: '', model: 'gpt-4o',
  geminiApiKey: '', geminiModel: 'gemini-2.0-flash',
  unsplashAccessKey: '',
  settingsVersion: SETTINGS_VERSION,
};
/** AI를 바로 쓸 수 있는지 — gcp는 서버가 처리하므로 항상 true, BYOK는 키가 있어야 한다 */
export function aiReady(s: Settings): boolean {
  if (s.provider === 'gcp') return true;
  return s.provider === 'gemini' ? !!s.geminiApiKey : !!s.apiKey;
}
export function loadSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null') as Partial<Settings> | null;
    if (!s) return DEFAULTS;
    const merged: Settings = { ...DEFAULTS, ...s };
    if ((s.settingsVersion ?? 1) < SETTINGS_VERSION) {
      // 1회 마이그레이션: 기존 BYOK 키는 남겨두고 기본 공급자만 서버 GCP로 전환
      merged.provider = 'gcp';
      merged.settingsVersion = SETTINGS_VERSION;
      try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged)); } catch { /* */ }
    }
    return merged;
  } catch { return DEFAULTS; }
}
export function saveSettings(s: Settings) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); }
