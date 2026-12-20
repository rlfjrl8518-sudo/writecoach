'use client';
import { useState, useEffect, useCallback, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  loadDB, saveDB, saveDBLocal, loadSettings, aiReady, mergeExpressions, mergeWeaknesses, groupByMonth,
  type WritingAnalysis, type WriteType, type WritingEntry, type ProofreadResult,
} from '@/lib/db';
import { analyzeWriting, evaluateAppeal, proofreadWriting, type AppealResult } from '@/lib/openai';
import { requestSync } from '@/lib/sync';
import Manuscript from '@/components/Manuscript';
import { suggestLessons } from '@/lib/lessons';
import { confirmDialog } from '@/components/ConfirmDialog';

const TYPES: WriteType[] = ['묘사문', '설명문', '감상문', '의견문', '기사 리드', '카피라이팅', '에세이', '스토리텔링'];

const TYPE_GOALS: Record<WriteType, string> = {
  '묘사문':     '표현력·감각 묘사 향상',
  '설명문':     '전달력·구조화 능력 향상',
  '감상문':     '감정·생각 정리 및 표현',
  '의견문':     '논리적 주장·설득력 향상',
  '기사 리드':  '핵심 요약 및 정보 전달',
  '카피라이팅': '후킹·설득·행동 유도',
  '에세이':     '경험·생각을 깊이 있게 서술',
  '스토리텔링': '이야기 구성 및 몰입감 향상',
};

const BREAKDOWN_KEYS: (keyof WritingAnalysis['score_breakdown'])[] = [
  '표현력', '전달력', '구체성', '논리성', '가독성',
];

function Loading({ streamLen = 0, label = '읽는 중' }: { streamLen?: number; label?: string }) {
  return (
    <div style={{ padding: '18px 0' }}>
      <div className="star-loader" />
      <div className="star-loader-text">{label}{streamLen > 0 ? ` · ${streamLen}자` : '…'}</div>
    </div>
  );
}

/** "고치기 전 → 고친 뒤" 예시에서 고치기 전 부분 (원고지에 밑줄 그을 구절) */
function beforePart(ex: string) {
  const i = ex.indexOf('→');
  return (i >= 0 ? ex.slice(0, i) : '').replace(/^[\s"'“”‘’「」]+|[\s"'“”‘’「」]+$/g, '').trim();
}
function marksOf(a: WritingAnalysis | null, p: ProofreadResult | null) {
  return [...(a?.improvement_examples ?? []).map(beforePart), ...(p?.changes ?? []).map(c => c.original)].filter(Boolean);
}

const VERDICT_TEXT = { '인용': '의견을 받아들였어요', '일부 인용': '일부만 받아들였어요', '기각': '처음 평가를 유지해요' } as const;

function AppealResultView({ appeal, originalScore, onReset }: { appeal: AppealResult; originalScore: number; onReset: () => void }) {
  const changed = appeal.revisedScore !== originalScore;
  return (
    <div className="animate-fade-in">
      <div style={{ fontSize: 14, fontWeight: 500, color: appeal.verdict === '기각' ? 'var(--ink-3)' : 'var(--green)' }}>
        {VERDICT_TEXT[appeal.verdict]}{changed && <> · <span className="strike">{originalScore}</span> → {appeal.revisedScore}점</>}
      </div>
      <p className="feedback">{appeal.reasoning}</p>
      {appeal.acceptedPoints.length > 0 && <div style={{ fontSize: 13, marginTop: 8 }}><span className="g-dim">받아들인 점 · </span>{appeal.acceptedPoints.join(' / ')}</div>}
      {appeal.rejectedPoints.length > 0 && <div style={{ fontSize: 13, marginTop: 4 }}><span className="g-dim">받아들이지 않은 점 · </span>{appeal.rejectedPoints.join(' / ')}</div>}
      <button className="link-btn quiet" onClick={onReset}>다시 남기기</button>
    </div>
  );
}

function ProofreadPanel({
  result, loading, streamLen, tab, onTabChange, originalText, onReanalyze,
}: {
  result: ProofreadResult | null;
  loading: boolean;
  streamLen: number;
  tab: 'original' | 'corrected';
  onTabChange: (t: 'original' | 'corrected') => void;
  originalText: string;
  onReanalyze: () => void;
}) {
  if (loading) return <Loading streamLen={streamLen} label="고쳐 쓰는 중" />;
  if (!result) return null;
  return (
    <div className="animate-fade-in">
      {result.changes.map((c, i) => (
        <div key={i} style={{ padding: '14px 0', borderTop: '1px solid var(--rule)' }}>
          <div className="g-dim" style={{ fontSize: 12, marginBottom: 4 }}>{c.reason}</div>
          <div className="t-read strike" style={{ fontSize: 15, lineHeight: 1.8 }}>{c.original}</div>
          <div className="t-read fix" style={{ fontSize: 15, lineHeight: 1.8 }}>{c.revised}</div>
        </div>
      ))}
      <div className="seg" style={{ marginTop: 14 }}>
        {(['corrected', 'original'] as const).map(t => (
          <button key={t} className={tab === t ? 'on' : ''} onClick={() => onTabChange(t)}>{t === 'original' ? '원문' : '고친 글 전체'}</button>
        ))}
        <button onClick={onReanalyze}>다시 첨삭</button>
      </div>
      <p className="t-read" style={{ fontSize: 15, lineHeight: 1.95, whiteSpace: 'pre-wrap', margin: 0, color: 'var(--ink-2)' }}>
        {tab === 'original' ? originalText : result.corrected}
      </p>
    </div>
  );
}

function AnalysisDetail({ a, compact = false }: { a: WritingAnalysis; compact?: boolean }) {
  const bd = BREAKDOWN_KEYS.map(k => `${k} ${a.score_breakdown?.[k] ?? 0}`).join(' · ');
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
        <span className="t-read" style={{ fontSize: 26 }}>{a.score}<span className="g-dim" style={{ fontSize: 13, fontFamily: 'var(--font-ui)' }}> / 100</span></span>
        <span className="g-dim" style={{ fontSize: 12 }}>{bd}</span>
      </div>
      {(a.strengths || []).length > 0 && (
        <div style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}>
          <div className="g-dim" style={{ fontSize: 12, marginBottom: 2 }}>잘된 점</div>
          {a.strengths.map(s => <div key={s}>{s}</div>)}
        </div>
      )}
      {(a.weaknesses || []).length > 0 && (
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.75 }}>
          <div className="g-dim" style={{ fontSize: 12, marginBottom: 2 }}>다듬을 점</div>
          {a.weaknesses.map(w => <div key={w}>{w}</div>)}
        </div>
      )}
      {!compact && (a.improvement_suggestions || []).length > 0 && (
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.75 }}>
          <div className="g-dim" style={{ fontSize: 12, marginBottom: 2 }}>해 볼 것</div>
          {a.improvement_suggestions.map((s, i) => <div key={i} style={{ marginBottom: 4 }}>{s}</div>)}
        </div>
      )}
      {(() => {
        const cs = suggestLessons([...(a.weaknesses || []), ...(a.improvement_suggestions || [])]);
        return cs.length > 0 && (
          <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.75 }}>
            <div className="g-dim" style={{ fontSize: 12, marginBottom: 2 }}>도움이 될 수업</div>
            {cs.map(c => <div key={c.id}><Link href={`/practice?l=${c.id}`} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>{c.title}</Link> <span className="g-dim">— {c.point}</span></div>)}
          </div>
        );
      })()}
      {(a.improvement_examples || []).map((ex, i) => {
        const arrow = ex.indexOf('→');
        const before = arrow !== -1 ? ex.slice(0, arrow).trim() : '';
        const after = arrow !== -1 ? ex.slice(arrow + 1).trim() : ex;
        return (
          <div key={i} style={{ padding: '14px 0 0', marginTop: 14, borderTop: '1px solid var(--rule)' }}>
            {before && <div className="t-read strike" style={{ fontSize: 15, lineHeight: 1.8 }}>{before}</div>}
            <div className="t-read fix" style={{ fontSize: 15, lineHeight: 1.8 }}>{after}</div>
          </div>
        );
      })}
    </div>
  );
}

const DRAFT_KEY = 'writing_draft';

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function WritingPageInner() {
  const searchParams = useSearchParams();
  const today = new Date().toISOString().split('T')[0];

  const [date,   setDate]   = useState(() => loadDraft()?.date ?? today);
  const [type,   setType]   = useState<WriteType>(() => loadDraft()?.type ?? '에세이');
  const [topic,  setTopic]  = useState(() => loadDraft()?.topic ?? '');
  const [text,   setText]   = useState(() => loadDraft()?.text ?? '');
  const [loading, setLoading] = useState(false);
  const [streamLen, setStreamLen] = useState(0);
  const [result,  setResult]  = useState<WritingAnalysis | null>(null);
  const [analysisOpen, setAnalysisOpen] = useState(true);
  const [appealOpen,   setAppealOpen]   = useState(false);
  const [appealText,   setAppealText]   = useState('');
  const [appealLoading, setAppealLoading] = useState(false);
  const [appealStreamLen, setAppealStreamLen] = useState(0);
  const [appealResult, setAppealResult] = useState<AppealResult | null>(null);
  const [appealedFor,  setAppealedFor]  = useState<number | null>(null);
  const [err,    setErr]    = useState('');
  const [saved,  setSaved]  = useState(false);
  const [history, setHistory] = useState<WritingEntry[]>([]);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [analyzingId, setAnalyzingId] = useState<number | null>(null);
  const [openMonths, setOpenMonths] = useState<Set<string>>(new Set());
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyTypeFilter, setHistoryTypeFilter] = useState<WriteType | ''>('');
  const [analyzedText,  setAnalyzedText]  = useState('');
  const [analyzedType,  setAnalyzedType]  = useState<WriteType>('에세이');
  const [analyzedTopic, setAnalyzedTopic] = useState('');
  const [currentEntryId, setCurrentEntryId] = useState<number | null>(null);
  const [proofreadResult,    setProofreadResult]    = useState<ProofreadResult | null>(null);
  const [proofreadLoading,   setProofreadLoading]   = useState(false);
  const [proofreadStreamLen, setProofreadStreamLen] = useState(0);
  const [proofreadTab,       setProofreadTab]       = useState<'original' | 'corrected'>('corrected');
  const [proofreadForKey,    setProofreadForKey]    = useState<string | null>(null);

  useEffect(() => {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ date, type, topic, text })); } catch {}
  }, [date, type, topic, text]);

  useEffect(() => {
    const db = loadDB();
    setHistory([...db.writings].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)));
  }, [saved]);

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return history.filter(e =>
      (!historyTypeFilter || e.type === historyTypeFilter) &&
      (!q || e.topic.toLowerCase().includes(q) || e.text.toLowerCase().includes(q))
    );
  }, [history, historyQuery, historyTypeFilter]);
  const monthGroups = useMemo(() => groupByMonth(filteredHistory, e => e.date), [filteredHistory]);

  function toggleMonth(key: string) {
    setOpenMonths(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  const focusHandled = useRef(false);
  useEffect(() => {
    if (focusHandled.current || history.length === 0) return;
    const focusId = Number(searchParams.get('focus'));
    const entry = focusId ? history.find(e => e.id === focusId) : undefined;
    if (!entry) return;
    focusHandled.current = true;
    setExpanded(focusId);
    const month = groupByMonth([entry], e => e.date)[0]?.key;
    if (month) setOpenMonths(prev => new Set(prev).add(month));
    requestAnimationFrame(() => {
      document.getElementById(`entry-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }, [history, searchParams]);

  const dispatchScore = useCallback((score: number) => {
    window.dispatchEvent(new CustomEvent('score-updated', { detail: { score } }));
  }, []);

  async function handleAnalyze() {
    const s = loadSettings();
    if (!aiReady(s)) { setErr('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (!text.trim()) { setErr('글을 작성해주세요.'); return; }
    setLoading(true); setErr(''); setResult(null); setStreamLen(0);
    try {
      const res = await analyzeWriting(s, type, topic, text,
        (chunk) => setStreamLen(l => l + chunk.length));
      setResult(res);
      setAnalysisOpen(true);
      setAppealOpen(false); setAppealText(''); setAppealResult(null); setAppealedFor(null);
      dispatchScore(res.score);
      const db = loadDB();
      const newId = Date.now();
      db.writings.push({ id: newId, date, type, topic, text, status: '분석완료', analysis: res, createdAt: new Date().toISOString() });
      mergeExpressions(db, res.expressions || []);
      mergeWeaknesses(db, res.weaknesses || []);
      saveDB(db);
      setAnalyzedText(text); setAnalyzedType(type); setAnalyzedTopic(topic);
      setCurrentEntryId(newId);
      setProofreadResult(null); setProofreadForKey(null);
      setText(''); setTopic('');
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      setSaved(s => !s);
      setLoading(false);
      // 평가가 끝나면 첨삭까지 이어서 받는다 (버튼 한 번 덜 누르게)
      void handleProofread(text, type, topic, res, 'current', newId);
    } catch (e: unknown) {
      setErr('분석 오류: ' + (e instanceof Error ? e.message : String(e)));
    } finally { setLoading(false); }
  }

  async function handleAppeal(resultToAppeal: WritingAnalysis, entryId?: number) {
    const s = loadSettings();
    if (!aiReady(s)) { setErr('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (!appealText.trim()) { setErr('이의 신청 내용을 입력해주세요.'); return; }
    setAppealLoading(true); setErr(''); setAppealResult(null); setAppealStreamLen(0);
    try {
      const res = await evaluateAppeal(s, type, topic, text || '', resultToAppeal, appealText,
        (chunk) => setAppealStreamLen(l => l + chunk.length));
      setAppealResult(res);
      setAppealedFor(entryId ?? null);
      if (res.verdict !== '기각') dispatchScore(res.revisedScore);
    } catch (e: unknown) {
      setErr('재심 오류: ' + (e instanceof Error ? e.message : String(e)));
    } finally { setAppealLoading(false); }
  }

  function handleSaveOnly() {
    if (!text.trim()) { setErr('글을 작성해주세요.'); return; }
    const db = loadDB();
    db.writings.push({ id: Date.now(), date, type, topic, text, status: '미분석', createdAt: new Date().toISOString() });
    saveDB(db);
    setText(''); setTopic('');
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    setSaved(s => !s);
  }

  async function handleAnalyzeEntry(entry: WritingEntry) {
    const s = loadSettings();
    if (!aiReady(s)) { setErr('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    setAnalyzingId(entry.id); setErr('');
    try {
      const res = await analyzeWriting(s, entry.type, entry.topic, entry.text);
      dispatchScore(res.score);
      const db = loadDB();
      const idx = db.writings.findIndex(w => w.id === entry.id);
      if (idx !== -1) {
        db.writings[idx] = { ...db.writings[idx], status: '분석완료', analysis: res };
        mergeExpressions(db, res.expressions || []);
        mergeWeaknesses(db, res.weaknesses || []);
        saveDB(db);
      }
      setSaved(s => !s);
    } catch (e: unknown) {
      setErr('분석 오류: ' + (e instanceof Error ? e.message : String(e)));
    } finally { setAnalyzingId(null); }
  }

  async function handleProofread(
    targetText: string, targetType: WriteType, targetTopic: string,
    analysis: WritingAnalysis, key: string, entryId: number | null,
  ) {
    const s = loadSettings();
    if (!aiReady(s)) { setErr('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    setProofreadLoading(true); setProofreadResult(null); setProofreadStreamLen(0);
    setProofreadForKey(key); setProofreadTab('corrected');
    try {
      const res = await proofreadWriting(s, targetType, targetTopic, targetText, analysis,
        (chunk) => setProofreadStreamLen(l => l + chunk.length));
      setProofreadResult(res);
      // 첨삭 결과를 기록에 저장 — 패널을 닫거나 다시 열어도 유지된다("재첨삭"으로 덮어쓸 수 있음)
      if (entryId !== null) {
        const db = loadDB();
        const idx = db.writings.findIndex(w => w.id === entryId);
        if (idx !== -1) {
          db.writings[idx] = { ...db.writings[idx], proofread: res, proofreadAt: new Date().toISOString() };
          saveDB(db);
          setSaved(s => !s);
        }
      }
    } catch (e: unknown) {
      setErr('첨삭 오류: ' + (e instanceof Error ? e.message : String(e)));
      setProofreadForKey(null);
    } finally { setProofreadLoading(false); }
  }

  async function handleDelete(id: number) {
    if (!await confirmDialog('이 글을 지울까요?', { danger: true, confirmLabel: '지우기' })) return;
    const db = loadDB();
    db.writings = db.writings.filter(w => w.id !== id);
    db._deletedIds = [...(db._deletedIds ?? []), id];
    saveDBLocal(db);
    setSaved(s => !s);
    requestSync(300);
  }

  const persistedProof = history.find(h => h.id === currentEntryId)?.proofread ?? null;
  const curProof = (proofreadForKey === 'current' ? proofreadResult : null) ?? persistedProof;
  const showSheet = !!result && !loading && !text.trim();

  return (
    <div className="page">
      <header className="page-head">
        <h1>글</h1>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <Link href="/writing/book" className="g-dim" style={{ fontSize: 13, padding: '8px 0' }}>나의 문집</Link>
        </div>
      </header>

      <div className="cols">
        {/* 쓰는 면 */}
        <section className="col-main panel">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
            <input className="px-input" aria-label="제목" placeholder="제목" value={topic} onChange={e => setTopic(e.target.value)}
              style={{ flex: '1 1 240px', margin: 0, border: 'none', borderBottom: '1px solid var(--rule)', background: 'transparent', padding: '8px 0', fontFamily: 'var(--font-read)', fontSize: 20 }} />
            <select className="px-select" aria-label="갈래" value={type} onChange={e => setType(e.target.value as WriteType)}
              style={{ width: 'auto', margin: 0, border: 'none', background: 'transparent', color: 'var(--ink-3)', fontSize: 13 }}>
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
            <input className="px-input" type="date" aria-label="날짜" value={date} onChange={e => setDate(e.target.value)}
              style={{ width: 'auto', margin: 0, border: 'none', background: 'transparent', color: 'var(--ink-3)', fontSize: 13 }} />
          </div>

          {showSheet ? (
            <>
              <Manuscript text={analyzedText} marks={marksOf(result, curProof)} />
              <div className="g-dim" style={{ fontSize: 12, marginTop: 8 }}>붉은 밑줄은 첨삭에서 짚은 곳이에요.</div>
            </>
          ) : (
            <textarea className="manuscript" aria-label="본문" placeholder="여기에 쓰세요. 다 쓰면 첨삭을 받아 보세요."
              value={text} onChange={e => setText(e.target.value)} />
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 12, flexWrap: 'wrap' }}>
            <span className="g-dim" style={{ fontSize: 13 }}>
              {showSheet ? `${analyzedText.length.toLocaleString()}자` : `${text.length.toLocaleString()}자 · ${TYPE_GOALS[type]}`}
            </span>
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 20 }}>
              {showSheet ? (
                <button className="link-btn" onClick={() => { setText(analyzedText); setResult(null); }}>고쳐 쓰기</button>
              ) : (
                <>
                  <button className="link-btn quiet" onClick={handleSaveOnly} disabled={loading || !text.trim()}>저장만</button>
                  <button className="g-btn primary" style={{ margin: 0 }} onClick={handleAnalyze} disabled={loading || !text.trim()}>{loading ? '읽는 중…' : '평가·첨삭 받기'}</button>
                </>
              )}
            </span>
          </div>
          {err && <div style={{ marginTop: 10, fontSize: 13, color: 'var(--red)' }}>{err}</div>}
        </section>

        {/* 여백: 평가·첨삭 */}
        <aside className="col-side" aria-label="평가와 첨삭" style={{ gap: 20 }}>
          {loading && <Loading streamLen={streamLen} />}
          {!loading && !result && (
            <section className="panel">
              <h2 className="panel-h">평가 · 첨삭</h2>
              <p className="g-dim t-read" style={{ fontSize: 15, lineHeight: 1.9, margin: 0 }}>
                다 쓴 글을 보내면 여기에 평가와 첨삭이 달려요.
              </p>
            </section>
          )}

          {result && !loading && (
            <section className="panel">
              <h2 className="panel-h">평가</h2>
              <AnalysisDetail a={result} compact={!analysisOpen} />
              <button className="link-btn quiet" onClick={() => setAnalysisOpen(v => !v)}>{analysisOpen ? '짧게 보기' : '자세히 보기'}</button>
            </section>
          )}

          {result && !loading && (
            <section className="panel">
              <h2 className="panel-h">첨삭</h2>
              {!(proofreadForKey === 'current' && proofreadLoading) && !curProof ? (
                <button className="link-btn" disabled={proofreadLoading}
                  onClick={() => handleProofread(analyzedText, analyzedType, analyzedTopic, result, 'current', currentEntryId)}>첨삭 받기</button>
              ) : (
                <ProofreadPanel result={curProof} loading={proofreadForKey === 'current' && proofreadLoading} streamLen={proofreadStreamLen}
                  tab={proofreadTab} onTabChange={setProofreadTab} originalText={analyzedText}
                  onReanalyze={() => handleProofread(analyzedText, analyzedType, analyzedTopic, result, 'current', currentEntryId)} />
              )}
            </section>
          )}

          {result && !loading && (
            <section>
              {!appealOpen && !appealResult && (
                <button className="link-btn quiet" onClick={() => { setAppealOpen(true); setAppealResult(null); }}>평가에 다른 의견 남기기</button>
              )}
              {appealOpen && !appealResult && (
                <div>
                  <h2 className="g-h">다른 의견</h2>
                  <p className="g-dim" style={{ fontSize: 13, margin: '0 0 8px', lineHeight: 1.7 }}>평가에서 놓친 의도나 맥락을 구체적으로 적어 주세요.</p>
                  <textarea className="px-textarea" rows={4} value={appealText} onChange={e => setAppealText(e.target.value)}
                    placeholder="예) 긴장감을 주려고 일부러 짧은 문장만 썼어요." style={{ minHeight: 96 }} />
                  <div style={{ display: 'flex', gap: 20 }}>
                    <button className="link-btn" onClick={() => handleAppeal(result)} disabled={appealLoading || !appealText.trim()}>
                      {appealLoading ? `다시 읽는 중…${appealStreamLen ? ` ${appealStreamLen}자` : ''}` : '보내기'}
                    </button>
                    <button className="link-btn quiet" onClick={() => { setAppealOpen(false); setAppealText(''); }}>취소</button>
                  </div>
                </div>
              )}
              {appealResult && (
                <AppealResultView appeal={appealResult} originalScore={result.score}
                  onReset={() => { setAppealResult(null); setAppealOpen(false); setAppealText(''); }} />
              )}
            </section>
          )}
        </aside>
      </div>

      {/* 지난 글 */}
      {history.length > 0 && (
        <section className="panel" style={{ marginTop: 28, maxWidth: 1040 }}>
          <div className="panel-h" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
            <h2 style={{ font: 'inherit', margin: 0 }}>지난 글 {filteredHistory.length}편</h2>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <input className="px-input" aria-label="지난 글 찾기" placeholder="찾기" value={historyQuery} onChange={e => setHistoryQuery(e.target.value)}
                style={{ width: 180, margin: 0, fontSize: 13, padding: '6px 10px' }} />
              <select className="px-select" aria-label="갈래로 거르기" value={historyTypeFilter} onChange={e => setHistoryTypeFilter(e.target.value as WriteType | '')}
                style={{ width: 'auto', margin: 0, fontSize: 13, padding: '6px 10px' }}>
                <option value="">모든 갈래</option>
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          {monthGroups.length === 0 && <p className="g-dim" style={{ fontSize: 14 }}>찾는 글이 없어요.</p>}
          {monthGroups.map(group => {
            const isOpen = openMonths.has(group.key);
            return (
              <div key={group.key}>
                <button onClick={() => toggleMonth(group.key)} aria-expanded={isOpen}
                  style={{ display: 'flex', width: '100%', gap: 8, padding: '14px 0', background: 'none', border: 'none', borderBottom: '1px solid var(--rule)', cursor: 'pointer', font: '500 14px var(--font-ui)', color: 'var(--ink)' }}>
                  {group.label}<span className="g-dim" style={{ marginLeft: 'auto', fontWeight: 400, fontSize: 13 }}>{group.items.length}편 {isOpen ? '접기' : '펼치기'}</span>
                </button>
                {isOpen && group.items.map(entry => (
                  <div key={entry.id} id={`entry-${entry.id}`}>
                    <button onClick={() => setExpanded(expanded === entry.id ? null : entry.id)} aria-expanded={expanded === entry.id}
                      className="row-link" style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid var(--rule-2)', cursor: 'pointer', textAlign: 'left' }}>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{entry.topic || entry.text.slice(0, 40)}</span>
                      <small>{entry.type} · {entry.analysis ? `${entry.analysis.score}점` : '평가 전'} · {entry.date.slice(5).replace('-', '.')}</small>
                    </button>
                    {expanded === entry.id && (
                      <div className="cols" style={{ padding: '24px 0 36px', gap: 40 }}>
                        <div className="col-main">
                          <Manuscript text={entry.text} marks={marksOf(entry.analysis ?? null, entry.proofread ?? null)} minRows={4} />
                          <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
                            <button className="link-btn quiet" onClick={() => { setText(entry.text); setTopic(entry.topic ?? ''); setType(entry.type as WriteType); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>이 글로 다시 쓰기</button>
                            <button className="link-btn quiet" style={{ color: 'var(--red)' }} onClick={() => handleDelete(entry.id)}>지우기</button>
                          </div>
                        </div>
                        <div className="col-side" style={{ gap: 24 }}>
                          {!entry.analysis ? (
                            <button className="link-btn" onClick={() => handleAnalyzeEntry(entry)} disabled={analyzingId !== null}>
                              {analyzingId === entry.id ? '읽는 중…' : '평가 받기'}
                            </button>
                          ) : (() => {
                            const isThis = proofreadForKey === String(entry.id);
                            const display = (isThis ? proofreadResult : null) ?? entry.proofread ?? null;
                            return (
                              <>
                                <section><h2 className="g-h">평가</h2><AnalysisDetail a={entry.analysis} /></section>
                                <section>
                                  <h2 className="g-h">첨삭</h2>
                                  {!(isThis && proofreadLoading) && !display ? (
                                    <button className="link-btn" disabled={proofreadLoading}
                                      onClick={() => handleProofread(entry.text, entry.type as WriteType, entry.topic ?? '', entry.analysis!, String(entry.id), entry.id)}>첨삭 받기</button>
                                  ) : (
                                    <ProofreadPanel result={display} loading={isThis && proofreadLoading} streamLen={proofreadStreamLen}
                                      tab={proofreadTab} onTabChange={setProofreadTab} originalText={entry.text}
                                      onReanalyze={() => handleProofread(entry.text, entry.type as WriteType, entry.topic ?? '', entry.analysis!, String(entry.id), entry.id)} />
                                  )}
                                </section>
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}


export default function WritingPage() {
  return (
    <Suspense>
      <WritingPageInner />
    </Suspense>
  );
}
