'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import ThemeSelector from './ThemeSelector';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="border-b border-foreground/10 bg-background/50 backdrop-blur">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          DevType
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/leaderboard"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Leaderboard
          </Link>
          <ThemeSelector />
          {session ? (
            <button
              onClick={() => signOut()}
              className="px-4 py-2 rounded bg-foreground/5 hover:bg-foreground/10 transition-colors"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => signIn('google')}
              className="px-4 py-2 rounded bg-primary text-white hover:opacity-90 transition-opacity"
            >
              Sign In
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

