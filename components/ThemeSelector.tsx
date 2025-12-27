'use client';

import { useThemeStore } from '@/store/themeStore';
import type { Theme } from '@/types';

const themes: Theme[] = ['default', 'mocha', 'nord', 'ocean', 'forest', 'sunset'];

export default function ThemeSelector() {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="flex gap-2">
      {themes.map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className={`px-3 py-1 rounded text-sm transition-colors capitalize ${
            theme === t
              ? 'bg-primary text-white'
              : 'bg-foreground/5 hover:bg-foreground/10'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

