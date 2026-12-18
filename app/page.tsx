'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loadDB, type DB } from '@/lib/db';
import { progress, writtenDays, monthSummary, todayKey } from '@/lib/progress';
import { chapterOf, WORDS, QUESTIONS } from '@/lib/curriculum';
import { craftOfDay } from '@/lib/craft';

const DRAFT_KEY = 'writing_draft';
const STEP_NAME = { warmup: '고쳐 쓰기', write: '한 편 쓰기', revise: '퇴고' } as const;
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

  const pv = progress(db);
  const craft = craftOfDay(today);
  const cur = pv.current;
  const ch = cur ? chapterOf(cur.su.n) : null;
  const nextStep = cur ? (!cur.steps.warmup ? null : !cur.steps.write ? 'write' : !cur.steps.revise ? 'revise' : null) : null;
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
        <section className="col-main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px 12px', marginBottom: 12 }}>
            <h2 className="g-h" style={{ margin: 0, whiteSpace: 'nowrap' }}>오늘 쓰기</h2>
            <span className="t-read" style={{ fontSize: 15, color: 'var(--ink-3)' }}>
              {prompt.label} <span style={{ color: 'var(--ink)' }}>{prompt.text}</span>
              <button className="link-btn quiet" style={{ marginLeft: 12, padding: '4px 0', fontSize: 13 }} onClick={() => setRoll(r => r + 1)}>다른 것</button>
            </span>
          </div>
          <textarea className="manuscript" value={text} onChange={e => saveDraft(e.target.value)}
            placeholder="첫 문장만 적어도 괜찮아요." aria-label="오늘 쓰기" style={{ minHeight: 304 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <span className="g-dim" style={{ fontSize: 13 }}>{text.trim().length}자 · 자동 저장</span>
            <button className="link-btn" onClick={() => router.push('/writing')}>{text.trim() ? '이어서 쓰고 첨삭 받기' : '글 화면에서 쓰기'}</button>
          </div>
        </section>

        <aside className="col-side">
          <section>
            <h2 className="g-h">이어서 배우기</h2>
            {cur && ch ? (
              <Link href="/practice" className="row-link" style={{ flexDirection: 'column', gap: 4, paddingTop: 2 }}>
                <small style={{ fontSize: 12 }}>{ch.n}장 {ch.title} · 제{cur.su.n}수</small>
                <span style={{ fontSize: 21 }}>{cur.su.title}</span>
                <small style={{ fontSize: 12 }}>{nextStep ? `다음은 ${STEP_NAME[nextStep]}` : '배우기부터'} · 24수 중 {pv.doneCount}수 마침</small>
              </Link>
            ) : (
              <p className="t-read" style={{ margin: 0 }}>24수를 모두 마쳤어요. 목차에서 아무 수나 다시 해 볼 수 있어요.</p>
            )}
          </section>

          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 className="g-h">오늘의 작법</h2>
              <Link href="/practice/craft" className="g-dim" style={{ fontSize: 13, padding: '6px 0' }}>작법 노트</Link>
            </div>
            <Link href={`/practice/craft#${craft.id}`} className="row-link" style={{ flexDirection: 'column', gap: 4, paddingTop: 2 }}>
              <small style={{ fontSize: 12 }}>{craft.theme}</small>
              <span style={{ fontSize: 19 }}>{craft.title}</span>
              <small style={{ fontSize: 13, whiteSpace: 'normal', lineHeight: 1.6 }}>{craft.practice}</small>
            </Link>
          </section>

          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 className="g-h">{m + 1}월</h2>
              <Link href="/calendar" className="g-dim" style={{ fontSize: 13, padding: '6px 0' }}>달력 · 월간 리포트</Link>
            </div>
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

          <section>
            <h2 className="g-h">최근 글</h2>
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
