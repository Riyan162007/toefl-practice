// Type definitions for TOEFL Practice App

export interface ReadingQuestion {
  id: string;
  type: 'multiple-choice' | 'insert-text' | 'summary' | 'inference';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  points: number;
}

export interface ReadingPassage {
  id: string;
  title: string;
  content: string;
  questions: ReadingQuestion[];
}

export interface ListeningQuestion {
  id: string;
  type: 'multiple-choice' | 'multiple-answer' | 'ordering';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  points: number;
}

export interface ListeningContent {
  id: string;
  type: 'conversation' | 'lecture';
  title: string;
  audioText: string; // Text for TTS or audio URL
  duration: number; // in seconds
  questions: ListeningQuestion[];
}

export interface SpeakingTask {
  id: string;
  type: 'independent' | 'integrated';
  taskNumber: number;
  prompt: string;
  readingText?: string;
  listeningText?: string;
  prepTime: number; // in seconds
  responseTime: number; // in seconds
}

export interface WritingTask {
  id: string;
  type: 'integrated' | 'independent';
  prompt: string;
  readingText?: string;
  listeningText?: string;
  timeLimit: number; // in minutes
  minWords: number;
}

export interface TestResult {
  readingScore: number;
  listeningScore: number;
  speakingScore: number;
  writingScore: number;
  totalScore: number;
  completedAt: Date;
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
  timeSpent?: number;
}

export interface SectionResult {
  sectionType: 'reading' | 'listening' | 'speaking' | 'writing';
  score: number;
  maxScore: number;
  answers: UserAnswer[];
  completedAt: Date;
}
