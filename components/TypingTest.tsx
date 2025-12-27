'use client';

import { useEffect, useRef, useState } from 'react';
import { useTypingStore } from '@/store/typingStore';
import { getRandomSnippet } from '@/lib/snippets';
import type { TestResult } from '@/types';

interface TypingTestProps {
  onComplete: (result: TestResult) => void;
}

export default function TypingTest({ onComplete }: TypingTestProps) {
  const {
    text,
    userInput,
    currentIndex,
    errors,
    startTime,
    isTestActive,
    isTestComplete,
    config,
    setText,
    setUserInput,
    startTest,
    endTest,
    resetTest,
    calculateResult,
  } = useTypingStore();

  const [wpm, setWpm] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!text) {
      const snippet = getRandomSnippet(config.language);
      setText(snippet);
    }
  }, [config.language, text, setText]);

  useEffect(() => {
    if (isTestActive && startTime && config.mode === 'timed') {
      const duration = config.duration === 'custom' ? (config.customDuration || 60) : config.duration;
      
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed >= duration) {
          endTest();
          const result = calculateResult();
          if (result) onComplete(result);
        } else {
          updateWPM();
        }
      }, 100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTestActive, startTime, config, endTest, calculateResult, onComplete]);

  useEffect(() => {
    if (isTestActive) {
      updateWPM();
    }
  }, [userInput, isTestActive]);

  const updateWPM = () => {
    if (!startTime) return;
    const timeInMinutes = (Date.now() - startTime) / 60000;
    const correctChars = currentIndex - errors;
    const netChars = correctChars - errors;
    const calculatedWpm = timeInMinutes > 0 ? Math.max(0, (netChars / 5) / timeInMinutes) : 0;
    setWpm(Math.round(calculatedWpm * 100) / 100);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    
    if (!isTestActive && !isTestComplete) {
      startTest();
    }

    if (isTestComplete) return;

    if (value.length <= text.length) {
      setUserInput(value);
    }

    if (value.length === text.length && value === text) {
      endTest();
      const result = calculateResult();
      if (result) onComplete(result);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      resetTest();
      const snippet = getRandomSnippet(config.language);
      setText(snippet);
      if (inputRef.current) {
        inputRef.current.value = '';
        inputRef.current.focus();
      }
    }
  };

  const handleRestart = () => {
    resetTest();
    const snippet = getRandomSnippet(config.language);
    setText(snippet);
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  const getCharClass = (index: number) => {
    if (index < currentIndex) {
      return userInput[index] === text[index] ? 'text-correct' : 'text-error';
    }
    if (index === currentIndex) {
      return 'bg-caret/30';
    }
    return 'text-foreground/50';
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold text-foreground">
          {isTestActive ? `${Math.round(wpm)} WPM` : '0 WPM'}
        </div>
        <button
          onClick={handleRestart}
          className="px-4 py-2 rounded bg-foreground/5 hover:bg-foreground/10 transition-colors"
        >
          Restart (Tab)
        </button>
      </div>

      <div className="relative">
        <div className="p-6 rounded-lg bg-background border border-foreground/10 min-h-[200px]">
          <div className="text-lg font-mono leading-relaxed whitespace-pre-wrap break-words">
            {text.split('').map((char, index) => (
              <span key={index} className={getCharClass(index)}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none"
          autoFocus
          spellCheck={false}
        />
      </div>

      {config.mode === 'timed' && startTime && (
        <div className="text-center text-foreground/70">
          Time remaining:{' '}
          {Math.max(
            0,
            Math.ceil(
              ((config.duration === 'custom' ? config.customDuration || 60 : config.duration) -
                (Date.now() - startTime) / 1000)
            )
          )}{' '}
          seconds
        </div>
      )}
    </div>
  );
}

