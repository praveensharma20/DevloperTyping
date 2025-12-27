export type Language = 'typescript' | 'javascript' | 'python' | 'rust' | 'go' | 'java' | 'cpp';

export type TestMode = 'timed' | 'practice';

export type Duration = 15 | 30 | 60 | 120 | 'custom';

export interface TestConfig {
  mode: TestMode;
  duration: Duration;
  language: Language;
  customDuration?: number;
}

export interface TypingState {
  text: string;
  userInput: string;
  currentIndex: number;
  errors: number;
  startTime: number | null;
  endTime: number | null;
  isTestActive: boolean;
  isTestComplete: boolean;
}

export interface TestResult {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  time: number;
  language: Language;
  timestamp: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

export interface Score {
  _id?: string;
  userId: string;
  userName: string;
  userImage?: string;
  wpm: number;
  accuracy: number;
  language: Language;
  weightedScore: number;
  timestamp: Date;
}

export type Theme = 'default' | 'mocha' | 'nord' | 'ocean' | 'forest' | 'sunset';

