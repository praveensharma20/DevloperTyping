import { create } from 'zustand';
import type { TestConfig, TypingState, TestResult, Language } from '@/types';

interface TypingStore extends TypingState {
  config: TestConfig;
  setConfig: (config: Partial<TestConfig>) => void;
  setText: (text: string) => void;
  setUserInput: (input: string) => void;
  setCurrentIndex: (index: number) => void;
  incrementErrors: () => void;
  startTest: () => void;
  endTest: () => void;
  resetTest: () => void;
  calculateResult: () => TestResult | null;
}

const initialConfig: TestConfig = {
  mode: 'timed',
  duration: 60,
  language: 'typescript',
};

const initialState: TypingState = {
  text: '',
  userInput: '',
  currentIndex: 0,
  errors: 0,
  startTime: null,
  endTime: null,
  isTestActive: false,
  isTestComplete: false,
};

export const useTypingStore = create<TypingStore>((set, get) => ({
  ...initialState,
  config: initialConfig,

  setConfig: (newConfig) =>
    set((state) => ({
      config: { ...state.config, ...newConfig },
    })),

  setText: (text) =>
    set({
      text,
      userInput: '',
      currentIndex: 0,
      errors: 0,
      isTestComplete: false,
    }),

  setUserInput: (input) => {
    const state = get();
    let errorCount = 0;
    
    // Count errors by comparing each character
    for (let i = 0; i < input.length && i < state.text.length; i++) {
      if (input[i] !== state.text[i]) {
        errorCount++;
      }
    }
    
    set({
      userInput: input,
      currentIndex: input.length,
      errors: errorCount,
    });
  },

  setCurrentIndex: (index) => set({ currentIndex: index }),

  incrementErrors: () => set((state) => ({ errors: state.errors + 1 })),

  startTest: () =>
    set({
      startTime: Date.now(),
      isTestActive: true,
      isTestComplete: false,
    }),

  endTest: () =>
    set({
      endTime: Date.now(),
      isTestActive: false,
      isTestComplete: true,
    }),

  resetTest: () =>
    set({
      ...initialState,
      text: get().text,
      config: get().config,
    }),

  calculateResult: () => {
    const state = get();
    if (!state.startTime || !state.endTime) return null;

    const timeInSeconds = (state.endTime - state.startTime) / 1000;
    const timeInMinutes = timeInSeconds / 60;

    const correctChars = state.currentIndex - state.errors;
    const incorrectChars = state.errors;
    const totalChars = state.currentIndex;
    const netChars = correctChars - incorrectChars;

    const wpm = timeInMinutes > 0 ? Math.max(0, (netChars / 5) / timeInMinutes) : 0;
    const rawWpm = timeInMinutes > 0 ? (totalChars / 5) / timeInMinutes : 0;
    const accuracy = totalChars > 0 ? ((correctChars / totalChars) * 100) : 0;

    return {
      wpm: Math.round(wpm * 100) / 100,
      rawWpm: Math.round(rawWpm * 100) / 100,
      accuracy: Math.round(accuracy * 100) / 100,
      correctChars,
      incorrectChars,
      totalChars,
      time: Math.round(timeInSeconds * 100) / 100,
      language: state.config.language,
      timestamp: new Date(),
    };
  },
}));

