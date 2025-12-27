'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import TypingTest from '@/components/TypingTest';
import TestConfig from '@/components/TestConfig';
import ResultsModal from '@/components/ResultsModal';
import { useTypingStore } from '@/store/typingStore';
import { useThemeStore } from '@/store/themeStore';
import type { TestResult } from '@/types';

export default function Home() {
  const [result, setResult] = useState<TestResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [personalBest, setPersonalBest] = useState<number>(0);
  const { resetTest } = useTypingStore();
  const { setTheme, theme } = useThemeStore();
  const { data: session } = useSession();

  useEffect(() => {
    setTheme(theme);
  }, [setTheme, theme]);

  useEffect(() => {
    if (session?.user) {
      fetchPersonalBest();
    }
  }, [session]);

  const fetchPersonalBest = async () => {
    try {
      const res = await fetch('/api/scores');
      const data = await res.json();
      if (data.scores && data.scores.length > 0) {
        const best = Math.max(...data.scores.map((s: any) => s.wpm));
        setPersonalBest(best);
      }
    } catch (error) {
      console.error('Error fetching personal best:', error);
    }
  };

  const handleComplete = async (testResult: TestResult) => {
    setResult(testResult);
    setShowResults(true);

    // Save score if user is logged in
    if (session?.user && testResult.accuracy >= 70) {
      try {
        await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            wpm: testResult.wpm,
            accuracy: testResult.accuracy,
            language: testResult.language,
          }),
        });
        if (testResult.wpm > personalBest) {
          setPersonalBest(testResult.wpm);
        }
      } catch (error) {
        console.error('Error saving score:', error);
      }
    }
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setResult(null);
    resetTest();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">DevType</h1>
          <p className="text-foreground/70">Master your coding speed with real code snippets</p>
        </div>

        <div className="mb-6">
          <TestConfig />
        </div>

        <div className="mb-6">
          <TypingTest onComplete={handleComplete} />
        </div>
      </div>

      {showResults && result && (
        <ResultsModal
          result={result}
          onClose={handleCloseResults}
          personalBest={personalBest}
        />
      )}
    </div>
  );
}

