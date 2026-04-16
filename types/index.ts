export interface TestResult {
  id: string;
  type: 'disleksi' | 'disgrafi';
  score: number;
  riskLevel: 'düşük' | 'orta' | 'yüksek';
  details: Record<string, number>;
  timestamp: Date;
}

export interface DisleksiQuestion {
  id: string;
  type: 'phonemic' | 'visual' | 'auditory';
  question: string;
  audioUrl?: string;
  options: string[];
  correctAnswer: number;
  timeLimit?: number;
}

export interface DisgrafiAnalysis {
  letterSize: number;
  lineSlant: number;
  spacing: number;
  pressure: number;
  consistency: number;
  legibility: number;
  [key: string]: number;
}

export interface TestState {
  currentTest: 'disleksi' | 'disgrafi' | null;
  currentQuestionIndex: number;
  answers: number[];
  startTime: number;
  results: TestResult[];
  addAnswer: (answer: number) => void;
  nextQuestion: () => void;
  startTest: (type: 'disleksi' | 'disgrafi') => void;
  saveResult: (result: TestResult) => void;
  reset: () => void;
}
