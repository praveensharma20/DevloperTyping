'use client';

'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { signIn } from 'next-auth/react';
import type { Score, Language } from '@/types';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | 'all'>('all');

  useEffect(() => {
    if (status === 'authenticated') {
      fetchScores();
    }
  }, [status, selectedLanguage]);

  const fetchScores = async () => {
    try {
      setLoading(true);
      const url = selectedLanguage === 'all' 
        ? '/api/scores' 
        : `/api/scores?language=${selectedLanguage}`;
      const res = await fetch(url);
      const data = await res.json();
      setScores(data.scores || []);
    } catch (error) {
      console.error('Error fetching scores:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
          <p className="text-foreground/70 mb-6">
            Sign in to track your progress and view your typing history
          </p>
          <button
            onClick={() => signIn('google')}
            className="px-6 py-3 rounded bg-primary text-white hover:opacity-90 transition-opacity"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  const personalBest = scores.length > 0 
    ? Math.max(...scores.map(s => s.wpm))
    : 0;

  const averageWpm = scores.length > 0
    ? scores.reduce((sum, s) => sum + s.wpm, 0) / scores.length
    : 0;

  const languages: (Language | 'all')[] = ['all', 'typescript', 'javascript', 'python', 'rust', 'go', 'java', 'cpp'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="mb-6">
          <label className="text-sm font-medium text-foreground/70 mb-2 block">
            Filter by Language
          </label>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1 rounded text-sm transition-colors capitalize ${
                  selectedLanguage === lang
                    ? 'bg-primary text-white'
                    : 'bg-foreground/5 hover:bg-foreground/10'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-6 rounded-lg bg-foreground/5 border border-foreground/10">
            <div className="text-sm text-foreground/70 mb-1">Personal Best</div>
            <div className="text-3xl font-bold text-primary">{Math.round(personalBest)} WPM</div>
          </div>
          <div className="p-6 rounded-lg bg-foreground/5 border border-foreground/10">
            <div className="text-sm text-foreground/70 mb-1">Average WPM</div>
            <div className="text-3xl font-bold text-secondary">{Math.round(averageWpm)} WPM</div>
          </div>
          <div className="p-6 rounded-lg bg-foreground/5 border border-foreground/10">
            <div className="text-sm text-foreground/70 mb-1">Total Tests</div>
            <div className="text-3xl font-bold text-foreground">{scores.length}</div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading scores...</div>
        ) : scores.length === 0 ? (
          <div className="text-center py-8 text-foreground/70">
            No scores yet. Start typing to see your progress!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-foreground/10">
                  <th className="text-left p-4">Date</th>
                  <th className="text-left p-4">Language</th>
                  <th className="text-right p-4">WPM</th>
                  <th className="text-right p-4">Accuracy</th>
                  <th className="text-right p-4">Score</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score) => (
                  <tr key={score._id} className="border-b border-foreground/5">
                    <td className="p-4 text-foreground/70">
                      {new Date(score.timestamp).toLocaleDateString()}
                    </td>
                    <td className="p-4 capitalize">{score.language}</td>
                    <td className="p-4 text-right font-semibold">{Math.round(score.wpm)}</td>
                    <td className="p-4 text-right">{score.accuracy.toFixed(1)}%</td>
                    <td className="p-4 text-right text-primary">
                      {Math.round(score.weightedScore)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

