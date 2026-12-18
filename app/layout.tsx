import type { Metadata } from 'next';
import { Gowun_Batang } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import CloudSync from '@/components/CloudSync';
import ClientLayout from '@/components/ClientLayout';
import ConfirmDialogRoot from '@/components/ConfirmDialog';
import SWRegister from '@/components/SWRegister';

const batang = Gowun_Batang({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-batang', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: '백지첩',
  description: '원고지에 쓰고, 고치고, 다시 쓰는 글쓰기 공책',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={batang.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F7F4EC" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="백지첩" />
        {/* IAP 뒤에 있으므로 manifest도 로그인 쿠키를 실어 요청해야 '앱 설치'가 뜬다 */}
        <link rel="manifest" href="/manifest.json" crossOrigin="use-credentials" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        {/* 다크 모드 플리커 방지: 첫 렌더 전에 data-theme 세팅 */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var s=localStorage.getItem('theme'),p=window.matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.setAttribute('data-theme',(s==='dark')?'dark':'light');})();` }} />
        {/* Pretendard: dynamic-subset (한국어 필요 글리프만 로드) */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SWRegister />
        <CloudSync />
        <ConfirmDialogRoot />
        <ClientLayout>
          <Navigation />
          <main className="main-layout">
            {children}
          </main>
        </ClientLayout>
      </body>
    </html>
  );
}
