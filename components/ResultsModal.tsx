'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { TestResult } from '@/types';

interface ResultsModalProps {
  result: TestResult;
  onClose: () => void;
  personalBest?: number;
}

export default function ResultsModal({ result, onClose, personalBest }: ResultsModalProps) {
  useEffect(() => {
    if (personalBest && result.wpm > personalBest) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [result.wpm, personalBest]);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-background border border-foreground/10 rounded-lg p-6 max-w-2xl w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Test Results</h2>
          <button
            onClick={onClose}
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{result.wpm}</div>
            <div className="text-sm text-foreground/70">WPM</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary">{result.rawWpm}</div>
            <div className="text-sm text-foreground/70">Raw WPM</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-correct">{result.accuracy.toFixed(1)}%</div>
            <div className="text-sm text-foreground/70">Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground">{result.time.toFixed(1)}s</div>
            <div className="text-sm text-foreground/70">Time</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded bg-foreground/5">
            <div className="text-sm text-foreground/70 mb-1">Correct Characters</div>
            <div className="text-xl font-semibold text-correct">{result.correctChars}</div>
          </div>
          <div className="p-4 rounded bg-foreground/5">
            <div className="text-sm text-foreground/70 mb-1">Incorrect Characters</div>
            <div className="text-xl font-semibold text-error">{result.incorrectChars}</div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded bg-primary text-white hover:opacity-90 transition-opacity"
          >
            Close (Esc)
          </button>
        </div>
      </div>
    </div>
  );
}

