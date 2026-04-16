import { DisleksiQuestion, TestResult } from '@/types';

export const disleksiQuestions: DisleksiQuestion[] = [
  // Fonemik Farkındalık Soruları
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
    type: 'phonemic',
    question: 'Hangi kelimeler kafiyeli?',
    options: ['Kedi-Bedi', 'Araba-Masa', 'Top-Kop', 'Ev-Ağaç'],
    correctAnswer: 2,
    timeLimit: 12000,
  },
  {
    id: '3',
    type: 'phonemic',
    question: '"Bal" kelimesinin ilk sesi nedir?',
    options: ['A', 'B', 'L', 'Ba'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '4',
    type: 'phonemic',
    question: 'Hangi kelime "M" sesiyle biter?',
    options: ['Kalem', 'Masa', 'Kedi', 'Top'],
    correctAnswer: 0,
    timeLimit: 10000,
  },
  {
    id: '5',
    type: 'phonemic',
    question: '"Kap" ve "Kal" kelimelerinde farklı olan ses hangisi?',
    options: ['K', 'A', 'P ve L', 'Hepsi aynı'],
    correctAnswer: 2,
    timeLimit: 12000,
  },
  
  // Görsel Algı Soruları
  {
    id: '6',
    type: 'visual',
    question: 'Hangi harf farklı?',
    options: ['b', 'b', 'd', 'b'],
    correctAnswer: 2,
    timeLimit: 8000,
  },
  {
    id: '7',
    type: 'visual',
    question: 'Hangi kelime doğru yazılmış?',
    options: ['Oklu', 'Okul', 'Oluk', 'Ukol'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '8',
    type: 'visual',
    question: 'Hangi harf çifti aynı?',
    options: ['p-q', 'b-d', 'm-n', 'o-o'],
    correctAnswer: 3,
    timeLimit: 8000,
  },
  {
    id: '9',
    type: 'visual',
    question: 'Hangi kelimede harf eksik?',
    options: ['Masa', 'Klem', 'Kedi', 'Araba'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '10',
    type: 'visual',
    question: 'Aynı harflerden oluşan kelime hangisi?',
    options: ['Kedi', 'Anne', 'Masa', 'Okul'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  
  // İşitsel İşleme Soruları
  {
    id: '11',
    type: 'auditory',
    question: 'Kaç hece var? "Kelebek"',
    options: ['2', '3', '4', '5'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '12',
    type: 'auditory',
    question: 'Kaç hece var? "Araba"',
    options: ['2', '3', '4', '1'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '13',
    type: 'auditory',
    question: '"Elma" kelimesinde kaç ses var?',
    options: ['3', '4', '5', '2'],
    correctAnswer: 1,
    timeLimit: 12000,
  },
  {
    id: '14',
    type: 'auditory',
    question: 'Hangi kelime daha uzun?',
    options: ['At', 'Kelebek', 'Top', 'Ev'],
    correctAnswer: 1,
    timeLimit: 10000,
  },
  {
    id: '15',
    type: 'auditory',
    question: '"Masa" kelimesinin son sesi nedir?',
    options: ['M', 'A', 'S', 'Sa'],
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
