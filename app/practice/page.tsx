'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { loadDB, saveDB, loadSettings, aiReady, mergeExpressions, mergeWeaknesses, type DB, type WritingEntry, type WritingAnalysis } from '@/lib/db';
import { analyzeWriting, evaluateWarmup, evaluateRevision, type WarmupFeedback, type RevisionFeedback } from '@/lib/openai';
import { progress, suProgress, todayKey, dayKey, type Step } from '@/lib/progress';
import { ALL_SU, QUESTIONS, chapterOf, findOwnSentences, type Su } from '@/lib/curriculum';
import PunctBar from '@/components/practice/PunctBar';

/* ═══════════════════════════════════════════════════════════════
   수업 — 배우기 → 고쳐 쓰기 → 한 편 쓰기 → 퇴고
   재료는 될 수 있으면 '내 글'. 퇴고에서 남긴 이유는 교정 노트로 쌓인다.
═══════════════════════════════════════════════════════════════ */

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const err = (e: unknown) => (e instanceof Error ? e.message : String(e));

function logStep(su: number, step: Step, avg: number, drill: string) {
  const db = loadDB();
  db.drillLogs = [...(db.drillLogs ?? []), { id: Date.now(), drill, avg, createdAt: new Date().toISOString(), su, step }];
  saveDB(db);
}

type Tab = 'teach' | Step;
const TABS: { k: Tab; label: string }[] = [
  { k: 'teach', label: '배우기' }, { k: 'warmup', label: '고쳐 쓰기' }, { k: 'write', label: '한 편 쓰기' }, { k: 'revise', label: '퇴고' },
];

/* ── 배우기 ── */
function Teach({ su }: { su: Su }) {
  return (
    <div>
      <p className="lesson-diagnose" style={{ margin: '0 0 18px' }}>{su.diagnose}</p>
      <div className="lesson-teach">{su.teach.map((t, i) => <p key={i}>{t}</p>)}</div>
      <ol className="lesson-steps">
        {su.steps.map((s, i) => <li key={i}><b>{i + 1}</b><span>{s}</span></li>)}
      </ol>
      <div className="lesson-example">
        <div className="ex-before">{su.example.before}</div>
        <div>{su.example.after}</div>
        <div className="ex-why">{su.example.why}</div>
      </div>
    </div>
  );
}

/* ── 고쳐 쓰기 ── */
type FixMode = 'mine' | 'given' | 'copy';
function Fix({ su, db }: { su: Su; db: DB }) {
  const mine = useMemo(() => findOwnSentences(su, db.writings), [su, db.writings]);
  const quotes = useMemo(() => [
    ...(db.bookNotes ?? []).filter(n => n.quote).map(n => ({ text: n.quote!, from: db.books.find(b => b.id === n.bookId)?.title ?? '책' })),
    ...db.sentences.map(s => ({ text: s.sentence, from: s.source })),
  ].filter(x => x.text && x.text.length >= 8 && x.text.length < 220), [db]);
  const [mode, setMode] = useState<FixMode>(mine.length ? 'mine' : 'given');
  const [pick, setPick] = useState(() => hash(todayKey() + su.n));
  const pool = mode === 'mine' ? mine : mode === 'copy' ? quotes : su.fix.items.map(t => ({ text: t, from: '' }));
  const item = pool.length ? pool[pick % pool.length] : null;
  const task = mode === 'copy'
    ? `이 문장이 왜 좋은지 한 줄로 적고, 같은 구조(길이·리듬·뼈대)로 내 이야기 한 문장을 지어 보세요. 「${su.title}」을 섞으면 더 좋아요.`
    : su.fix.task;
  const [why, setWhy] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState<WarmupFeedback | null>(null);
  const [msg, setMsg] = useState('');
  const ta = useRef<HTMLTextAreaElement>(null);

  async function submit() {
    const s = loadSettings();
    if (!aiReady(s)) { setMsg('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (!item) return;
    if (mode === 'copy' && !why.trim()) { setMsg('좋은 이유를 한 줄 먼저 적어 주세요.'); return; }
    setBusy(true); setMsg('');
    try {
      const ans = mode === 'copy' ? `[왜 좋은가] ${why.trim()}\n[구조를 빌린 내 문장] ${answer.trim()}` : answer.trim();
      const r = await evaluateWarmup(s, su.title, `${su.diagnose} ${su.teach.join(' ')} 방법: ${su.steps.join(' / ')}`, task, item.text, ans);
      setFb(r);
      logStep(su.n, 'warmup', r.applied ? 7 : 4, mode === 'mine' ? '내 글 고쳐 쓰기' : mode === 'copy' ? '필사 분석' : '고쳐 쓰기');
    } catch (e) { setMsg('오류: ' + err(e)); }
    finally { setBusy(false); }
  }

  return (
    <div>
      {!fb && (
        <div className="seg">
          {mine.length > 0 && <button className={mode === 'mine' ? 'on' : ''} onClick={() => { setMode('mine'); setAnswer(''); }}>내 글에서<small>{mine.length}</small></button>}
          <button className={mode === 'given' ? 'on' : ''} onClick={() => { setMode('given'); setAnswer(''); }}>예문</button>
          {quotes.length > 0 && <button className={mode === 'copy' ? 'on' : ''} onClick={() => { setMode('copy'); setAnswer(''); }}>모은 문장 따라 쓰기</button>}
        </div>
      )}
      <p style={{ fontSize: 14, lineHeight: 1.7, margin: '4px 0 0', color: 'var(--ink-2)' }}>{task}</p>
      {item ? (
        <div className="fix-source">
          {item.text}
          {item.from && <div className="g-dim" style={{ fontSize: 12, marginTop: 4, fontFamily: 'var(--font-ui)' }}>{mode === 'mine' ? `내 글 · ${item.from}` : item.from}</div>}
        </div>
      ) : <p className="g-dim" style={{ fontSize: 14 }}>고칠 문장이 없어요.</p>}
      {!fb && pool.length > 1 && <button className="link-btn quiet" style={{ paddingTop: 0 }} onClick={() => { setPick(p => p + 1); setAnswer(''); }}>다른 문장</button>}
      {mode === 'copy' && (
        <input className="px-input" value={why} onChange={e => setWhy(e.target.value)} disabled={!!fb} placeholder="이 문장이 좋은 이유 한 줄" aria-label="좋은 이유" />
      )}
      <textarea ref={ta} className="px-textarea" value={answer} onChange={e => setAnswer(e.target.value)} disabled={!!fb}
        style={{ minHeight: 84 }} aria-label="고친 문장" placeholder={mode === 'copy' ? '구조를 빌린 내 문장' : '고친 문장을 적어 주세요. 한두 문장이면 돼요.'} />
      {!fb && <PunctBar target={ta} value={answer} onChange={setAnswer} />}
      {!fb && <button className="link-btn" disabled={busy || !answer.trim() || !item} onClick={submit}>{busy ? '읽는 중…' : '보내기'}</button>}
      {msg && <div style={{ color: 'var(--red)', fontSize: 13, marginTop: 6 }}>{msg}</div>}
      {fb && (
        <div className="anim-in">
          <p className="feedback">{fb.feedback}</p>
          {fb.better && <div className="fix-better"><span>예시</span>{fb.better}</div>}
        </div>
      )}
    </div>
  );
}

/* ── 한 편 쓰기 ── */
function Compose({ su }: { su: Su }) {
  const [useQ, setUseQ] = useState(false);
  const [roll, setRoll] = useState(0);
  const question = QUESTIONS[(hash(todayKey()) + roll) % QUESTIONS.length];
  const past = useMemo(() => loadDB().writings.filter(w => w.su === su.n).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0], [su.n]);
  const topic = useQ ? question : su.write.prompt;
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [stream, setStream] = useState(0);
  const [res, setRes] = useState<WritingAnalysis | null>(null);
  const [msg, setMsg] = useState('');
  const ta = useRef<HTMLTextAreaElement>(null);
  const min = su.write.min;

  async function submit() {
    const s = loadSettings();
    if (!aiReady(s)) { setMsg('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (text.trim().length < min) { setMsg(`${min}자 넘게 써 주세요. (지금 ${text.trim().length}자)`); return; }
    setBusy(true); setMsg(''); setStream(0);
    try {
      const a = await analyzeWriting(s, su.write.type, topic, text.trim(), c => setStream(n => n + c.length), { title: su.title, checks: su.write.checks });
      const db = loadDB();
      const entry: WritingEntry = {
        id: Date.now(), date: todayKey(), type: su.write.type as WritingEntry['type'], topic: `[제${su.n}수 ${su.title}] ${topic}`,
        text: text.trim(), status: '분석완료', analysis: a, createdAt: new Date().toISOString(), su: su.n,
      };
      db.writings.push(entry);
      mergeExpressions(db, a.expressions || []);
      mergeWeaknesses(db, a.weaknesses || []);
      saveDB(db);
      setRes(a);
    } catch (e) { setMsg('평가 오류: ' + err(e)); }
    finally { setBusy(false); }
  }

  return (
    <div>
      {!res && (
        <div className="seg">
          <button className={!useQ ? 'on' : ''} onClick={() => setUseQ(false)}>이 수의 주제</button>
          <button className={useQ ? 'on' : ''} onClick={() => setUseQ(true)}>오늘의 질문</button>
          {useQ && <button onClick={() => setRoll(r => r + 1)}>다른 질문</button>}
        </div>
      )}
      <p className="t-read" style={{ fontSize: 18, lineHeight: 1.6, margin: '4px 0 6px' }}>{topic}</p>
      <ul className="check-list">{su.write.checks.map((c, i) => <li key={i}>{c}</li>)}</ul>
      {past && !res && (
        <details style={{ margin: '16px 0 0' }}>
          <summary className="g-dim" style={{ cursor: 'pointer', fontSize: 13 }}>지난번 이 수에서 쓴 글 · {past.createdAt.slice(0, 10)}</summary>
          <div className="t-read" style={{ fontSize: 15, lineHeight: 1.9, whiteSpace: 'pre-wrap', marginTop: 8, color: 'var(--ink-2)' }}>{past.revised?.text ?? past.text}</div>
        </details>
      )}
      <textarea ref={ta} className="manuscript" value={text} onChange={e => setText(e.target.value)} disabled={busy || !!res}
        style={{ marginTop: 18 }} aria-label="한 편 쓰기" placeholder="10분 동안 끝까지 써 보세요. 고치는 건 퇴고에서 해요." />
      {!res && <PunctBar target={ta} value={text} onChange={setText} />}
      {!res && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontSize: 13, color: text.trim().length >= min ? 'var(--green)' : 'var(--ink-3)' }}>{text.trim().length} / {min}자</span>
          <button className="link-btn" style={{ marginLeft: 'auto' }} disabled={busy || !text.trim()} onClick={submit}>{busy ? `읽는 중…${stream ? ` ${stream}자` : ''}` : '평가 받기'}</button>
        </div>
      )}
      {msg && <div style={{ color: 'var(--red)', fontSize: 13, marginTop: 6 }}>{msg}</div>}
      {res && (
        <div className="anim-in" style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}>
          <div className="g-dim" style={{ fontSize: 12, marginBottom: 8 }}>{res.score}점 · {Object.entries(res.score_breakdown).map(([k, v]) => `${k} ${v}`).join(' · ')}</div>
          {res.strengths?.[0] && <div><span className="g-dim">잘된 점 · </span>{res.strengths[0]}</div>}
          {res.weaknesses?.slice(0, 2).map((w, i) => <div key={i} className="fix"><span className="g-dim">다듬을 점 · </span>{w}</div>)}
        </div>
      )}
    </div>
  );
}

/* ── 퇴고 ── */
function Revise({ su, db }: { su: Su; db: DB }) {
  const target = useMemo(() => {
    const mine = db.writings.filter(w => w.su === su.n).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return mine.find(w => dayKey(w.createdAt) === todayKey()) ?? mine[0] ?? null;
  }, [db.writings, su.n]);
  const [text, setText] = useState(() => target?.revised?.text ?? target?.text ?? '');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState<RevisionFeedback | null>(null);
  const [msg, setMsg] = useState('');
  const ta = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { setText(target?.revised?.text ?? target?.text ?? ''); }, [target?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!target) return <p className="g-dim" style={{ fontSize: 14 }}>한 편 쓰기를 먼저 마쳐 주세요. 퇴고는 그 글로 해요.</p>;
  const pointed = [...(target.analysis?.weaknesses ?? []).slice(0, 2), ...(target.analysis?.improvement_examples ?? []).slice(0, 1)];
  const changed = text.trim() !== target.text.trim();

  async function submit() {
    const s = loadSettings();
    if (!aiReady(s)) { setMsg('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (!changed) { setMsg('한 곳이라도 고쳐 주세요.'); return; }
    if (!note.trim()) { setMsg('고친 이유를 한 줄 남겨 주세요. 교정 노트에 쌓여요.'); return; }
    setBusy(true); setMsg('');
    try {
      const r = await evaluateRevision(s, su.title, su.write.checks, target!.text, text.trim(), note.trim(), pointed);
      const fresh = loadDB();
      const w = fresh.writings.find(x => x.id === target!.id);
      if (w) w.revised = { text: text.trim(), note: note.trim(), at: new Date().toISOString(), feedback: r.feedback, improved: r.improved };
      saveDB(fresh);
      logStep(su.n, 'revise', r.improved ? 7 : 4, '퇴고');
      setFb(r);
    } catch (e) { setMsg('오류: ' + err(e)); }
    finally { setBusy(false); }
  }

  return (
    <div>
      <h3 className="g-h">볼 곳</h3>
      <ul className="check-list" style={{ marginTop: 0 }}>
        {su.write.checks.map((c, i) => <li key={`c${i}`}>{c}</li>)}
        {pointed.map((p, i) => <li key={`p${i}`} className="pointed">{p}</li>)}
      </ul>
      <textarea ref={ta} className="manuscript" value={text} onChange={e => setText(e.target.value)} disabled={busy || !!fb} style={{ marginTop: 18 }} aria-label="퇴고" />
      {!fb && <PunctBar target={ta} value={text} onChange={setText} />}
      {!fb && (
        <>
          <input className="px-input" value={note} onChange={e => setNote(e.target.value)} aria-label="고친 이유"
            placeholder="고친 이유 한 줄 (예: '슬펐다'를 지우고 장면 하나로 바꿈)" />
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <button className="link-btn quiet" onClick={() => setText(target.text)} disabled={!changed}>처음 글로</button>
            <button className="link-btn" style={{ marginLeft: 'auto' }} disabled={busy || !changed || !note.trim()} onClick={submit}>{busy ? '읽는 중…' : '보내기'}</button>
          </div>
        </>
      )}
      {msg && <div style={{ color: 'var(--red)', fontSize: 13, marginTop: 6 }}>{msg}</div>}
      {fb && (
        <div className="anim-in">
          <p className="feedback">{fb.feedback}</p>
          {fb.next && <div className="fix-better"><span>다음엔</span>{fb.next}</div>}
        </div>
      )}
    </div>
  );
}

/* ── 교정 노트 ── */
function CorrectionNotes({ db }: { db: DB }) {
  const notes = db.writings.filter(w => w.revised).sort((a, b) => b.revised!.at.localeCompare(a.revised!.at)).slice(0, 8);
  if (!notes.length) return null;
  return (
    <section style={{ marginTop: 48 }}>
      <h2 className="g-h">교정 노트</h2>
      {notes.map(w => {
        const s = w.su ? ALL_SU.find(x => x.n === w.su) : null;
        return (
          <div key={w.id} className="note-row">
            <span className="g-dim">{w.revised!.at.slice(5, 10).replace('-', '.')}{s ? ` · ${s.title}` : ''}</span>
            <span>{w.revised!.note}</span>
            <span style={{ color: w.revised!.improved ? 'var(--green)' : 'var(--ink-3)' }}>{w.revised!.improved ? '나아짐' : '그대로'}</span>
          </div>
        );
      })}
    </section>
  );
}

export default function PracticePage() {
  const [db, setDb] = useState<DB | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab | null>(null);
  useEffect(() => {
    const load = () => setDb(loadDB());
    load();
    window.addEventListener('db-saved', load);
    return () => window.removeEventListener('db-saved', load);
  }, []);
  if (!db) return null;

  const pv = progress(db);
  const n = selected ?? pv.current?.su.n ?? 1;
  const sp = suProgress(db, n)!;
  const su = sp.su;
  const ch = chapterOf(su.n);
  const started = sp.steps.warmup || sp.steps.write || sp.steps.revise;
  const nextStep: Step = !sp.steps.warmup ? 'warmup' : !sp.steps.write ? 'write' : 'revise';
  const shown: Tab = tab ?? (started && !sp.done ? nextStep : 'teach');
  const idx = TABS.findIndex(t => t.k === shown);
  const choose = (k: number) => { setSelected(k); setTab('teach'); window.scrollTo({ top: 0 }); };

  return (
    <div className="page" style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
      <nav aria-label="24수 목차" className="toc" style={{ flex: '1 1 200px', maxWidth: 240 }}>
        <div className="seg" style={{ margin: 0 }}>
          <span style={{ padding: '6px 0', fontSize: 13, borderBottom: '1px solid var(--ink)' }}>24수 수업</span>
          <Link href="/practice/craft" className="g-dim" style={{ padding: '6px 0', fontSize: 13 }}>작법 노트</Link>
        </div>
        <div className="g-h" style={{ margin: 0 }}>목차 · 24수 중 {pv.doneCount}수 마침</div>
        {pv.chapters.map(c => (
          <div key={c.ch.n} className="toc-ch">
            <span>{c.ch.n}장 {c.ch.title}</span>
            {c.sus.map(s => (
              <button key={s.su.n} onClick={() => choose(s.su.n)} aria-current={s.su.n === su.n ? 'true' : undefined}
                className={[s.su.n === su.n ? 'on' : '', s.done ? 'done' : ''].filter(Boolean).join(' ')}>
                <span>{s.su.n} {s.su.title}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ flex: '3 1 480px', minWidth: 0, maxWidth: 680 }}>
        <header style={{ marginBottom: 28 }}>
          <div className="g-dim" style={{ fontSize: 13 }}>{ch.n}장 {ch.title} · {ch.dim}</div>
          <h1 className="t-title" style={{ fontSize: 32, margin: '6px 0 0' }}>제{su.n}수 {su.title}</h1>
        </header>

        <div className="step-tabs" role="tablist" aria-label="수업 단계">
          {TABS.map(t => (
            <button key={t.k} role="tab" aria-selected={shown === t.k} onClick={() => setTab(t.k)}
              className={[shown === t.k ? 'on' : '', t.k !== 'teach' && sp.steps[t.k] ? 'done' : ''].filter(Boolean).join(' ')}>{t.label}</button>
          ))}
        </div>

        <div key={`${su.n}-${shown}`} className="anim-in">
          {shown === 'teach' && <Teach su={su} />}
          {shown === 'warmup' && <Fix su={su} db={db} />}
          {shown === 'write' && <Compose su={su} />}
          {shown === 'revise' && <Revise su={su} db={db} />}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, gap: 20 }}>
          {idx > 0 ? <button className="link-btn quiet" onClick={() => setTab(TABS[idx - 1].k)}>{TABS[idx - 1].label}로</button> : <span />}
          {idx < TABS.length - 1
            ? <button className="link-btn" onClick={() => { setTab(TABS[idx + 1].k); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{TABS[idx + 1].label}로</button>
            : sp.done && pv.current && pv.current.su.n !== su.n
              ? <button className="link-btn" onClick={() => choose(pv.current!.su.n)}>다음 수 「{pv.current.su.title}」</button>
              : <span />}
        </div>

        {shown === 'revise' && <CorrectionNotes db={db} />}
      </div>
    </div>
  );
}
