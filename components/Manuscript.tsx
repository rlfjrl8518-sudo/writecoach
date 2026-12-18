'use client';
import { useMemo } from 'react';

/** 글을 원고지 칸에 한 글자씩 앉힌다. 문단 첫머리는 한 칸 들여 쓰고, 줄바꿈은 줄을 넘긴다.
 *  marks: 붉은 밑줄을 그을 구절 (첨삭에서 지적한 원문) */
export default function Manuscript({ text, marks = [], cols = 20, minRows = 6 }: { text: string; marks?: string[]; cols?: number; minRows?: number }) {
  const cells = useMemo(() => {
    const hl = new Set<number>();
    marks.filter(m => m && m.length >= 2).forEach(m => {
      let i = text.indexOf(m);
      while (i >= 0) { for (let k = i; k < i + m.length; k++) hl.add(k); i = text.indexOf(m, i + m.length); }
    });
    const out: { ch: string; hl: boolean }[] = [];
    const paras = text.split('\n');
    let pos = 0;
    paras.forEach((p, pi) => {
      if (p.trim()) {
        out.push({ ch: '', hl: false });               // 들여쓰기 한 칸 (원래 앞 공백은 버린다)
        const lead = p.length - p.trimStart().length;
        for (let k = lead; k < p.trimEnd().length; k++) out.push({ ch: /\s/.test(p[k]) ? '' : p[k], hl: hl.has(pos + k) });
        while (out.length % cols) out.push({ ch: '', hl: false });
      }
      pos += p.length + (pi < paras.length - 1 ? 1 : 0);
    });
    while (out.length < cols * minRows) out.push({ ch: '', hl: false });
    return out;
  }, [text, marks, cols, minRows]);

  return (
    <div className="ms-sheet">
      <div className="ms-grid" aria-label="원고지">
        {cells.map((c, i) => <span key={i} className={c.hl && c.ch ? 'hl' : undefined}>{c.ch}</span>)}
      </div>
    </div>
  );
}
