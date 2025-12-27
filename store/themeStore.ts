import { create } from 'zustand';
import type { Theme } from '@/types';

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const themes: Record<Theme, Record<string, string>> = {
  default: {
    '--background': '#1e1e1e',
    '--foreground': '#d4d4d4',
    '--primary': '#569cd6',
    '--secondary': '#4ec9b0',
    '--accent': '#ce9178',
    '--error': '#f48771',
    '--correct': '#4ec9b0',
    '--caret': '#d4d4d4',
  },
  mocha: {
    '--background': '#1e1e2e',
    '--foreground': '#cdd6f4',
    '--primary': '#89b4fa',
    '--secondary': '#a6e3a1',
    '--accent': '#f9e2af',
    '--error': '#f38ba8',
    '--correct': '#a6e3a1',
    '--caret': '#cdd6f4',
  },
  nord: {
    '--background': '#2e3440',
    '--foreground': '#d8dee9',
    '--primary': '#5e81ac',
    '--secondary': '#88c0d0',
    '--accent': '#81a1c1',
    '--error': '#bf616a',
    '--correct': '#a3be8c',
    '--caret': '#d8dee9',
  },
  ocean: {
    '--background': '#0f1419',
    '--foreground': '#bfbfbf',
    '--primary': '#39bae6',
    '--secondary': '#59c2ff',
    '--accent': '#f29668',
    '--error': '#ff3333',
    '--correct': '#95e6cb',
    '--caret': '#bfbfbf',
  },
  forest: {
    '--background': '#1a1f2e',
    '--foreground': '#b8c5db',
    '--primary': '#6bcf7f',
    '--secondary': '#52ad66',
    '--accent': '#f4a261',
    '--error': '#e63946',
    '--correct': '#6bcf7f',
    '--caret': '#b8c5db',
  },
  sunset: {
    '--background': '#1a1a2e',
    '--foreground': '#eee',
    '--primary': '#ff6b6b',
    '--secondary': '#ffa07a',
    '--accent': '#ffd93d',
    '--error': '#ff4757',
    '--correct': '#2ed573',
    '--caret': '#eee',
  },
};

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'default',
  setTheme: (theme) => {
    set({ theme });
    const root = document.documentElement;
    Object.entries(themes[theme]).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  },
}));

