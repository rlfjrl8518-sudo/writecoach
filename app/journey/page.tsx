import { redirect } from 'next/navigation';
// 예전 '기록(여정)' 화면 — 지금은 달력으로 옮겼다
export default function Page() { redirect('/calendar'); }
