'use client';
import { useEffect, useRef, useState } from 'react';
import { loadDB, saveDB, loadSettings, aiReady, type DB } from '@/lib/db';
import { evaluateLesson, type LessonFeedback } from '@/lib/openai';
import { lessonProgress } from '@/lib/progress';
import { LESSONS, LESSON_GROUPS, LESSON_CREDIT, lessonById, nextLesson, type Lesson } from '@/lib/lessons';
import PunctBar from '@/components/practice/PunctBar';

/* ═══════════════════════════════════════════════════════════════
   수업 — 한 항목 = 한 화면. 읽고(설명·예시) → 바로 3~5문장 쓰고 → 첨삭 한 번. 그러면 끝.
═══════════════════════════════════════════════════════════════ */

const err = (e: unknown) => (e instanceof Error ? e.message : String(e));
const draftKey = (id: string) => `lesson_draft_${id}`;

function readParam(): string | null {
  try { return new URLSearchParams(window.location.search).get('l'); } catch { return null; }
}

function Exercise({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState<LessonFeedback | null>(null);
  const [msg, setMsg] = useState('');
  const ta = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setFb(null); setMsg('');
    try { setText(localStorage.getItem(draftKey(lesson.id)) ?? ''); } catch { setText(''); }
  }, [lesson.id]);

  function change(v: string) {
    setText(v);
    try { localStorage.setItem(draftKey(lesson.id), v); } catch { /* 저장 공간이 없으면 그냥 둔다 */ }
  }

  async function submit() {
    const s = loadSettings();
    if (!aiReady(s)) { setMsg('설정에서 AI 연결을 먼저 확인해 주세요.'); return; }
    if (text.trim().length < 20) { setMsg('두세 문장은 써 주세요.'); return; }
    setBusy(true); setMsg('');
    try {
      const r = await evaluateLesson(s, lesson.title, lesson.point, lesson.task, text.trim());
      setFb(r);
      const db = loadDB();
      db.drillLogs = [...(db.drillLogs ?? []), {
        id: Date.now(), drill: lesson.title, avg: r.applied ? 7 : 4, createdAt: new Date().toISOString(),
        lesson: lesson.id, text: text.trim(), feedback: r.feedback,
      }];
      saveDB(db);
      onDone();
    } catch (e) { setMsg('오류: ' + err(e)); }
    finally { setBusy(false); }
  }

  return (
    <section className="panel">
      <h2 className="panel-h">써 보기</h2>
      <p className="lesson-task">{lesson.task}</p>
      <textarea ref={ta} className="manuscript" value={text} onChange={e => change(e.target.value)}
        placeholder="3~5문장이면 충분해요." aria-label="써 보기" style={{ minHeight: 176 }} />
      <PunctBar target={ta} value={text} onChange={change} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 12 }}>
        <span className="g-dim" style={{ fontSize: 13 }}>{text.trim().length}자{msg && <span style={{ color: 'var(--red)', marginLeft: 12 }}>{msg}</span>}</span>
        <button className="g-btn primary" onClick={submit} disabled={busy}>{busy ? '보는 중…' : fb ? '다시 첨삭 받기' : '첨삭 받기'}</button>
      </div>

      {fb && (
        <div className="feedback anim-in">
          <div className="fb-verdict" data-ok={fb.applied ? '1' : '0'}>{fb.applied ? '기법이 들어갔어요' : '아직 기법이 덜 보여요'}</div>
          <p>{fb.feedback}</p>
          {fb.original && fb.better && (
            <div className="fb-fix">
              <div className="ex-before">{fb.original}</div>
              <div>{fb.better}</div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default function PracticePage() {
  const [db, setDb] = useState<DB | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [justDone, setJustDone] = useState(false);

  useEffect(() => {
    const load = () => setDb(loadDB());
    load();
    const p = readParam();
    if (p && lessonById(p)) setId(p);
    window.addEventListener('db-saved', load);
    return () => window.removeEventListener('db-saved', load);
  }, []);
  if (!db) return null;

  const pv = lessonProgress(db);
  const lesson = (id && lessonById(id)) || pv.current || LESSONS[0];
  const group = open ?? lesson.group;
  const next = nextLesson(lesson.id);
  const groupIdx = LESSON_GROUPS.indexOf(lesson.group) + 1;

  function choose(l: Lesson) {
    setId(l.id); setOpen(l.group); setJustDone(false);
    try { window.history.replaceState(null, '', `/practice?l=${l.id}`); } catch { /* 무시 */ }
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="page lesson-page">
      <nav aria-label="수업 목록" className="lesson-list">
        <div className="lesson-list-head">
          <span>수업</span>
          <small>{pv.doneCount} / {pv.total}</small>
        </div>
        {LESSON_GROUPS.map((g, gi) => {
          const items = LESSONS.filter(l => l.group === g);
          const doneN = items.filter(l => pv.done.has(l.id)).length;
          const isOpen = g === group;
          return (
            <div key={g} className="lesson-group">
              <button className="lesson-group-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? '' : g)}>
                <span>{gi + 1}. {g}</span><small>{doneN}/{items.length}</small>
              </button>
              {isOpen && items.map(l => (
                <button key={l.id} onClick={() => choose(l)} aria-current={l.id === lesson.id ? 'true' : undefined}
                  className={['lesson-item', l.id === lesson.id ? 'on' : '', pv.done.has(l.id) ? 'done' : ''].filter(Boolean).join(' ')}>
                  {l.title}
                </button>
              ))}
            </div>
          );
        })}
      </nav>

      <article key={lesson.id} className="lesson-main anim-in">
        <header className="lesson-head">
          <div className="g-dim" style={{ fontSize: 13 }}>{groupIdx}. {lesson.group}{pv.done.has(lesson.id) ? ' · 해 봄' : ''}</div>
          <h1>{lesson.title}</h1>
          <p className="lesson-point">{lesson.point}</p>
        </header>

        <section className="panel">
          <h2 className="panel-h">설명</h2>
          <div className="lesson-teach">{lesson.body.map((t, i) => <p key={i}>{t}</p>)}</div>
        </section>

        <section className="panel">
          <h2 className="panel-h">예시</h2>
          <div className="lesson-example">
            <div><span className="ex-tag">전</span><span className="ex-before">{lesson.example.before}</span></div>
            <div><span className="ex-tag">후</span><span style={{ whiteSpace: 'pre-line' }}>{lesson.example.after}</span></div>
            <div className="ex-why">{lesson.example.why}</div>
          </div>
        </section>

        <Exercise lesson={lesson} onDone={() => setJustDone(true)} />

        <footer className="lesson-foot">
          {lesson.src?.length
            ? <span className="g-dim">참고: {LESSON_CREDIT.name}의 게시물 {lesson.src.map((s, i) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{i ? ', ' : ''}{s.label}</a>
              ))}</span>
            : <span />}
          {next && <button className={justDone ? "g-btn primary" : "link-btn"} onClick={() => choose(next)}>다음: {next.title}</button>}
        </footer>
      </article>
    </div>
  );
}
