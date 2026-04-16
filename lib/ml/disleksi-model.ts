import { DisleksiQuestion, TestResult } from '@/types';

export const disleksiQuestions: DisleksiQuestion[] = [
  {
    id: '1',
    type: 'phonemic',
    question: 'Hangi kelime "K" sesiyle başlar?',
    options: ['Araba', 'Kedi', 'Masa', 'Elma'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '2',
    type: 'visual',
    question: 'Hangi harf farklı?',
    options: ['b', 'b', 'd', 'b'],
    correctAnswer: 2,
    timeLimit: 8000,
  },
  {
    id: '3',
    type: 'phonemic',
    question: 'Hangi kelimeler kafiyeli?',
    options: ['Kedi-Bedi', 'Araba-Masa', 'Top-Kop', 'Ev-Ağaç'],
    correctAnswer: 2,
    timeLimit: 12000,
  },
  {
    id: '4',
    type: 'auditory',
    question: 'Kaç hece var? "Kelebek"',
    options: ['2', '3', '4', '5'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '5',
    type: 'visual',
    question: 'Hangi kelime doğru yazılmış?',
    options: ['Oklu', 'Okul', 'Oluk', 'Ukol'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
];

export function calculateDisleksiScore(
  answers: number[],
  timeTaken: number[]
): TestResult {
  let correctCount = 0;
  const details: Record<string, number> = {
    phonemic: 0,
    visual: 0,
    auditory: 0,
    speed: 0,
  };

  answers.forEach((answer, index) => {
    const question = disleksiQuestions[index];
    if (answer === question.correctAnswer) {
      correctCount++;
      details[question.type]++;
    }
  });

  const avgTime = timeTaken.reduce((a, b) => a + b, 0) / timeTaken.length;
  details.speed = avgTime < 8000 ? 100 : avgTime < 12000 ? 70 : 40;

  const score = (correctCount / disleksiQuestions.length) * 100;
  const riskLevel = score >= 70 ? 'düşük' : score >= 40 ? 'orta' : 'yüksek';

  return {
    id: Date.now().toString(),
    type: 'disleksi',
    score,
    riskLevel,
    details,
    timestamp: new Date(),
  };
}
