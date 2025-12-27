'use client';

import { useTypingStore } from '@/store/typingStore';
import type { Language, TestMode, Duration } from '@/types';

const languages: Language[] = ['typescript', 'javascript', 'python', 'rust', 'go', 'java', 'cpp'];
const durations: Duration[] = [15, 30, 60, 120, 'custom'];

export default function TestConfig() {
  const { config, setConfig } = useTypingStore();

  return (
    <div className="flex flex-col gap-4 p-4 bg-background/50 rounded-lg border border-foreground/10">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-foreground/70">Mode</label>
        <div className="flex gap-2">
          <button
            onClick={() => setConfig({ mode: 'timed' })}
            className={`px-4 py-2 rounded transition-colors ${
              config.mode === 'timed'
                ? 'bg-primary text-white'
                : 'bg-foreground/5 hover:bg-foreground/10'
            }`}
          >
            Timed
          </button>
          <button
            onClick={() => setConfig({ mode: 'practice' })}
            className={`px-4 py-2 rounded transition-colors ${
              config.mode === 'practice'
                ? 'bg-primary text-white'
                : 'bg-foreground/5 hover:bg-foreground/10'
            }`}
          >
            Practice
          </button>
        </div>
      </div>

      {config.mode === 'timed' && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground/70">Duration</label>
          <div className="flex flex-wrap gap-2">
            {durations.map((duration) => (
              <button
                key={duration}
                onClick={() => setConfig({ duration })}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  config.duration === duration
                    ? 'bg-primary text-white'
                    : 'bg-foreground/5 hover:bg-foreground/10'
                }`}
              >
                {duration === 'custom' ? 'Custom' : `${duration}s`}
              </button>
            ))}
          </div>
          {config.duration === 'custom' && (
            <input
              type="number"
              min="10"
              max="300"
              placeholder="Enter seconds"
              value={config.customDuration || ''}
              onChange={(e) =>
                setConfig({ customDuration: parseInt(e.target.value) || undefined })
              }
              className="px-3 py-2 rounded bg-foreground/5 border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-foreground/70">Language</label>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setConfig({ language: lang })}
              className={`px-3 py-1 rounded text-sm transition-colors capitalize ${
                config.language === lang
                  ? 'bg-primary text-white'
                  : 'bg-foreground/5 hover:bg-foreground/10'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

