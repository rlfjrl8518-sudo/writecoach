'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase';
import { retrySync } from '@/components/CloudSync';
import type { SyncStatus } from '@/components/CloudSync';

const TABS = [
  { href: '/',         label: '오늘', matches: ['/'] },
  { href: '/practice', label: '수업', matches: ['/practice'] },
  { href: '/writing',  label: '글',   matches: ['/writing'] },
  { href: '/books',    label: '책',   matches: ['/books'] },
  { href: '/calendar', label: '기록', matches: ['/calendar', '/report'] },
];

function isActive(tab: typeof TABS[0], path: string) {
  if (tab.href === '/') return path === '/';
  return tab.matches.some(m => path.startsWith(m));
}

const SYNC_TEXT: Record<SyncStatus, string> = {
  synced: '동기화됨', syncing: '동기화 중…', error: '동기화 오류 · 다시 시도', offline: '동기화 꺼짐', none: '',
};

function SyncLine() {
  const [status, setStatus] = useState<SyncStatus>('none');
  const router = useRouter();
  useEffect(() => {
    const handler = (e: Event) => setStatus((e as CustomEvent<SyncStatus>).detail);
    window.addEventListener('sync-status', handler);
    return () => window.removeEventListener('sync-status', handler);
  }, []);
  if (status === 'none') return null;
  return (
    <button className="nav-sync" style={status === 'error' ? { color: 'var(--red)' } : undefined}
      onClick={() => {
        if (status === 'error') { retrySync(); return; }
        router.push(status === 'offline' && isSupabaseConfigured && navigator.onLine ? '/login' : '/settings');
      }}>
      {SYNC_TEXT[status]}
    </button>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => { setDark(document.documentElement.getAttribute('data-theme') === 'dark'); }, []);
  if (dark === null) return null;
  return (
    <button className="nav-sync" onClick={() => {
      const next = !dark;
      setDark(next);
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      localStorage.setItem('theme', next ? 'dark' : 'light');
    }}>
      {dark ? '밝은 종이로' : '어두운 종이로'}
    </button>
  );
}

export default function Navigation() {
  const path = usePathname();
  return (
    <nav className="nav-root" aria-label="주 메뉴">
      <Link href="/" className="nav-logo">백지첩</Link>
      <div className="nav-tabs">
        {TABS.map(tab => (
          <Link key={tab.href} href={tab.href} className={`nav-link${isActive(tab, path) ? ' active' : ''}`}
            aria-current={isActive(tab, path) ? 'page' : undefined}>
            {tab.label}
          </Link>
        ))}
      </div>
      <div className="nav-foot">
        <Link href="/settings" className={`nav-link${path.startsWith('/settings') ? ' active' : ''}`}>설정</Link>
        <ThemeToggle />
        <SyncLine />
      </div>
    </nav>
  );
}
