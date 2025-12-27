'use client';

import { useEffect, useState } from 'react';
import type { Score, Language } from '@/types';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | 'all'>('all');

  useEffect(() => {
    fetchLeaderboard();
  }, [selectedLanguage]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const url = selectedLanguage === 'all'
        ? '/api/leaderboard'
        : `/api/leaderboard?language=${selectedLanguage}`;
      const res = await fetch(url);
      const data = await res.json();
      setLeaderboard(data.leaderboard || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const languages: (Language | 'all')[] = ['all', 'typescript', 'javascript', 'python', 'rust', 'go', 'java', 'cpp'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Global Leaderboard</h1>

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

        {loading ? (
          <div className="text-center py-8">Loading leaderboard...</div>
        ) : leaderboard.length === 0 ? (
          <div className="text-center py-8 text-foreground/70">
            No scores yet. Be the first to set a record!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-foreground/10">
                  <th className="text-left p-4">Rank</th>
                  <th className="text-left p-4">User</th>
                  <th className="text-left p-4">Language</th>
                  <th className="text-right p-4">WPM</th>
                  <th className="text-right p-4">Accuracy</th>
                  <th className="text-right p-4">Score</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((score, index) => (
                  <tr
                    key={score._id}
                    className={`border-b border-foreground/5 ${
                      index < 3 ? 'bg-foreground/5' : ''
                    }`}
                  >
                    <td className="p-4">
                      <span
                        className={`font-bold ${
                          index === 0
                            ? 'text-yellow-500'
                            : index === 1
                            ? 'text-gray-400'
                            : index === 2
                            ? 'text-orange-600'
                            : ''
                        }`}
                      >
                        #{index + 1}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {score.userImage && (
                          <img
                            src={score.userImage}
                            alt={score.userName}
                            className="w-8 h-8 rounded-full"
                          />
                        )}
                        <span>{score.userName}</span>
                      </div>
                    </td>
                    <td className="p-4 capitalize">{score.language}</td>
                    <td className="p-4 text-right font-semibold">{Math.round(score.wpm)}</td>
                    <td className="p-4 text-right">{score.accuracy.toFixed(1)}%</td>
                    <td className="p-4 text-right text-primary font-bold">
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

