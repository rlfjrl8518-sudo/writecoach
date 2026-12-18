'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CRAFTS, CRAFT_THEMES, CRAFT_CREDIT, type Craft } from '@/lib/craft';

const DRAFT_KEY = 'writing_draft';

/** 이 작법으로 쓰기 — 글 화면의 초안에 제목(과제)을 넣고 넘어간다. 쓰던 본문은 지우지 않는다 */
function startWith(c: Craft, go: (p: string) => void) {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...d, topic: `[작법] ${c.title} — ${c.practice}` }));
  } catch { /* 저장 공간이 없으면 그냥 넘어간다 */ }
  go('/writing');
}

function CraftCard({ c, onWrite }: { c: Craft; onWrite: () => void }) {
  return (
    <article id={c.id} style={{ padding: '28px 0', borderBottom: '1px solid var(--rule)' }}>
      <div className="g-dim" style={{ fontSize: 12, marginBottom: 4 }}>{c.theme}</div>
      <h2 className="t-title" style={{ fontSize: 22, margin: '0 0 12px' }}>{c.title}</h2>
      <p className="lesson-teach" style={{ margin: '0 0 14px' }}>{c.idea}</p>
      <ol className="lesson-steps" style={{ margin: '0 0 14px' }}>
        {c.steps.map((s, i) => <li key={i}><b>{i + 1}</b><span>{s}</span></li>)}
      </ol>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
        <span className="t-read fix" style={{ fontSize: 15, flex: '1 1 260px' }}>{c.practice}</span>
        <button className="link-btn" onClick={onWrite}>이걸로 쓰기</button>
      </div>
      <div className="g-dim" style={{ fontSize: 12, marginTop: 12, lineHeight: 1.8 }}>
        출처 · {c.sources.map((s, i) => (
          <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>{s.label}</a></span>
        ))}
      </div>
    </article>
  );
}

export default function CraftPage() {
  const router = useRouter();
  const [theme, setTheme] = useState<string>('');
  const [q, setQ] = useState('');
  const list = useMemo(() => CRAFTS.filter(c =>
    (!theme || c.theme === theme) &&
    (!q.trim() || (c.title + c.idea + c.practice).includes(q.trim()))
  ), [theme, q]);

  return (
    <div className="page" style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
      <nav aria-label="작법 갈래" className="toc" style={{ flex: '1 1 200px', maxWidth: 240 }}>
        <div className="seg" style={{ margin: 0 }}>
          <Link href="/practice" className="g-dim" style={{ padding: '6px 0', fontSize: 13 }}>24수 수업</Link>
          <span style={{ padding: '6px 0', fontSize: 13, borderBottom: '1px solid var(--ink)' }}>작법 노트</span>
        </div>
        <input className="px-input" aria-label="작법 찾기" placeholder="찾기 (예: 비유, 첫 문장)" value={q} onChange={e => setQ(e.target.value)} style={{ margin: 0, fontSize: 13 }} />
        <div className="toc-ch">
          <button className={!theme ? 'on' : ''} onClick={() => setTheme('')}><span>전체 {CRAFTS.length}</span></button>
          {CRAFT_THEMES.map(t => (
            <button key={t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>
              <span>{t}</span><span>{CRAFTS.filter(c => c.theme === t).length}</span>
            </button>
          ))}
        </div>
      </nav>

      <div style={{ flex: '3 1 480px', minWidth: 0, maxWidth: 680 }}>
        <header style={{ marginBottom: 8 }}>
          <h1 className="t-title" style={{ fontSize: 32, margin: 0 }}>작법 노트</h1>
          <p className="g-dim" style={{ fontSize: 13, lineHeight: 1.7, margin: '8px 0 0' }}>
            <a href={CRAFT_CREDIT.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>{CRAFT_CREDIT.name}({CRAFT_CREDIT.handle})</a>의
            작법 게시물에서 기법만 골라 정리했어요. 예문과 가사는 각 항목의 출처 게시물에서 볼 수 있어요.
          </p>
        </header>
        {list.length === 0 && <p className="g-dim" style={{ padding: '24px 0' }}>찾는 작법이 없어요.</p>}
        {list.map(c => <CraftCard key={c.id} c={c} onWrite={() => startWith(c, router.push)} />)}
      </div>
    </div>
  );
}
