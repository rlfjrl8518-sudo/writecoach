'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loadDB, type DB } from '@/lib/db';
import { lessonProgress, writtenDays, monthSummary, todayKey } from '@/lib/progress';
import { WORDS, QUESTIONS } from '@/lib/curriculum';

const DRAFT_KEY = 'writing_draft';
const WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function readDraft(): { date?: string; type?: string; topic?: string; text?: string } {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'); } catch { return {}; }
}

export default function TodayPage() {
  const router = useRouter();
  const [db, setDb] = useState<DB | null>(null);
  const [text, setText] = useState('');
  const [roll, setRoll] = useState(0);
  const today = todayKey();

  useEffect(() => {
    const load = () => setDb(loadDB());
    load();
    setText(readDraft().text ?? '');
    window.addEventListener('db-saved', load);
    return () => window.removeEventListener('db-saved', load);
  }, []);

  const prompt = useMemo(() => {
    const h = hash(today) + roll;
    return h % 2 === 0 ? { label: '글감', text: WORDS[h % WORDS.length] } : { label: '질문', text: QUESTIONS[h % QUESTIONS.length] };
  }, [today, roll]);

  if (!db) return null;

  const pv = lessonProgress(db);
  const cur = pv.current;
  const days = writtenDays(db);
  const month = monthSummary(db);
  const recent = [...db.writings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth();
  const lead = new Date(y, m, 1).getDay();
  const last = new Date(y, m + 1, 0).getDate();
  const ym = today.slice(0, 7);

  function saveDraft(v: string) {
    setText(v);
    try {
      const d = readDraft();
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ date: d.date ?? today, type: d.type ?? '에세이', topic: d.topic || `${prompt.label}: ${prompt.text}`, text: v }));
    } catch { /* 저장 공간이 없으면 그냥 둔다 */ }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>{m + 1}월 {now.getDate()}일, {WEEKDAY[now.getDay()]}요일</h1>
        <span className="meta">이번 달 {month.days}일 · {month.chars.toLocaleString()}자</span>
      </header>

      <div className="cols">
        <section className="col-main panel">
          <h2 className="panel-h">
            <span>오늘 쓰기</span>
            <small>{prompt.label} <span style={{ color: 'var(--ink)' }}>{prompt.text}</span>
              <button className="link-btn quiet" style={{ marginLeft: 10, padding: 0, fontSize: 13 }} onClick={() => setRoll(r => r + 1)}>다른 것</button>
            </small>
          </h2>
          <textarea className="manuscript" value={text} onChange={e => saveDraft(e.target.value)}
            placeholder="첫 문장만 적어도 괜찮아요." aria-label="오늘 쓰기" style={{ minHeight: 304 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <span className="g-dim" style={{ fontSize: 13 }}>{text.trim().length}자 · 자동 저장</span>
            <button className="link-btn" onClick={() => router.push('/writing')}>{text.trim() ? '이어서 쓰고 첨삭 받기' : '글 화면에서 쓰기'}</button>
          </div>
        </section>

        <aside className="col-side">
          <section className="panel">
            <h2 className="panel-h"><span>오늘의 수업</span><Link href="/practice">전체 {pv.doneCount}/{pv.total}</Link></h2>
            {cur ? (
              <Link href={`/practice?l=${cur.id}`} className="row-link" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 6, padding: 0 }}>
                <small style={{ fontSize: 12 }}>{cur.group}</small>
                <span style={{ fontSize: 20 }}>{cur.title}</span>
                <span className="t-read" style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--ink-2)', whiteSpace: 'normal' }}>{cur.point}</span>
                <small style={{ fontSize: 12, marginTop: 4 }}>읽고 3~5문장 쓰면 끝</small>
              </Link>
            ) : (
              <p className="t-read" style={{ margin: 0 }}>모든 수업을 한 번씩 해 봤어요. 목록에서 아무거나 다시 해 볼 수 있어요.</p>
            )}
          </section>

          <section className="panel">
            <h2 className="panel-h"><span>{m + 1}월</span><Link href="/calendar">달력 · 월간 리포트</Link></h2>
            <div className="cal" aria-label={`${m + 1}월 쓴 날`}>
              {WEEKDAY.map(w => <div key={w} className="future">{w}</div>)}
              {Array.from({ length: lead }).map((_, i) => <div key={`b${i}`} />)}
              {Array.from({ length: last }).map((_, i) => {
                const d = i + 1;
                const key = `${ym}-${String(d).padStart(2, '0')}`;
                const cls = [days.has(key) ? 'on' : '', key === today ? 'today' : key > today ? 'future' : ''].filter(Boolean).join(' ');
                return <div key={d} className={cls}>{d}<i /></div>;
              })}
            </div>
          </section>

          <section className="panel">
            <h2 className="panel-h"><span>최근 글</span><Link href="/writing">전체</Link></h2>
            {recent.length === 0
              ? <p className="g-dim" style={{ margin: 0, fontSize: 14 }}>아직 쓴 글이 없어요.</p>
              : recent.map(w => (
                <Link key={w.id} href={`/writing?focus=${w.id}`} className="row-link">
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{(w.topic || '').replace(/^\[[^\]]+\]\s*/, '') || w.text.slice(0, 20)}</span>
                  <small>{w.createdAt.slice(5, 10).replace('-', '.')}</small>
                </Link>
              ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
