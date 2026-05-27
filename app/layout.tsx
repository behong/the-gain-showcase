import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Gain Showcase',
  description: '데이터와 자동화를 통한 비즈니스 비효율 제거',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}