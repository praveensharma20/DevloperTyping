import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'DevType - Master Your Coding Speed',
  description: 'Practice typing with real code snippets and improve your WPM and accuracy',
  keywords: ['typing', 'coding', 'programming', 'speed', 'practice', 'WPM'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
        </Providers>
      </body>
    </html>
  );
}

