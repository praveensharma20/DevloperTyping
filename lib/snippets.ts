import snippetsData from '@/data/snippets.json';
import type { Language } from '@/types';

export function getRandomSnippet(language: Language): string {
  const snippets = snippetsData[language as keyof typeof snippetsData];
  if (!snippets || snippets.length === 0) {
    return 'const example = "Hello, World!";';
  }
  const randomIndex = Math.floor(Math.random() * snippets.length);
  return snippets[randomIndex];
}

export function getAllSnippets(language: Language): string[] {
  return snippetsData[language as keyof typeof snippetsData] || [];
}

