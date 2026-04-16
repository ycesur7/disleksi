'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useTestStore } from '@/store/test-store';
import { disleksiQuestions, calculateDisleksiScore } from '@/lib/ml/disleksi-model';
import { useRouter } from 'next/navigation';
import { Volume2, Clock } from 'lucide-react';

export default function DisleksiTest() {
  const router = useRouter();
  const { currentQuestionIndex, answers, addAnswer, nextQuestion, startTest, saveResult } = useTestStore();
  const [started, setStarted] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(0);
  const [timeTaken, setTimeTaken] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(10);

  const currentQuestion = disleksiQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / disleksiQuestions.length) * 100;

  useEffect(() => {
    if (started && currentQuestion) {
      setQuestionStartTime(Date.now());
      setTimeLeft(currentQuestion.timeLimit ? currentQuestion.timeLimit / 1000 : 10);
    }
  }, [currentQuestionIndex, started, currentQuestion]);

  useEffect(() => {
    if (!started || !currentQuestion) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(-1); // Zaman doldu
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, currentQuestionIndex]);

  const handleStart = () => {
    startTest('disleksi');
    setStarted(true);
    setTimeTaken([]);
  };

  const handleAnswer = (answerIndex: number) => {
    const elapsed = Date.now() - questionStartTime;
    setTimeTaken([...timeTaken, elapsed]);
    addAnswer(answerIndex);

    if (currentQuestionIndex < disleksiQuestions.length - 1) {
      nextQuestion();
    } else {
      // Test tamamlandı
      const result = calculateDisleksiScore(
        [...answers, answerIndex],
        [...timeTaken, elapsed]
      );
      saveResult(result);
      router.push('/sonuclar');
    }
  };

  const speakQuestion = () => {
    if ('speechSynthesis' in window && currentQuestion) {
      const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
      utterance.lang = 'tr-TR';
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center">Disleksi Tarama Testi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4 text-center">
              <p className="text-lg">
                Bu test {disleksiQuestions.length} sorudan oluşuyor. Her soru için süren var!
              </p>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p className="font-semibold">📝 Kurallar:</p>
                <ul className="text-sm space-y-1 text-left max-w-md mx-auto">
                  <li>• Her soruyu dikkatlice oku</li>
                  <li>• Hoparlör butonuna basarak soruyu dinleyebilirsin</li>
                  <li>• Doğru cevabı seç</li>
                  <li>• Zamanın dolmadan cevap vermeye çalış</li>
                </ul>
              </div>
            </div>
            <Button onClick={handleStart} className="w-full" size="lg">
              Teste Başla 🚀
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          <span className="text-lg font-semibold">{timeLeft}s</span>
        </div>
        <span className="text-sm text-muted-foreground">
          Soru {currentQuestionIndex + 1} / {disleksiQuestions.length}
        </span>
      </div>

      <Progress value={progress} className="h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-2xl flex-1">
                  {currentQuestion.question}
                </CardTitle>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={speakQuestion}
                  className="shrink-0"
                >
                  <Volume2 className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {currentQuestion.options.map((option, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full h-20 text-lg"
                      onClick={() => handleAnswer(index)}
                    >
                      {option}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
