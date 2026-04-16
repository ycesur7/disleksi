'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Trophy, Target, Zap, Star, CheckCircle } from 'lucide-react';

interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'kolay' | 'orta' | 'zor';
  type: 'phonemic' | 'visual' | 'memory';
  icon: string;
  color: string;
}

const exercises: Exercise[] = [
  {
    id: 'rhyme-match',
    title: 'Kafiye Eşleştir',
    description: 'Kafiyeli kelimeleri bul ve eşleştir',
    difficulty: 'kolay',
    type: 'phonemic',
    icon: '🎵',
    color: 'bg-blue-500',
  },
  {
    id: 'letter-hunt',
    title: 'Harf Avı',
    description: 'Karışık harfler arasından doğru harfi bul',
    difficulty: 'kolay',
    type: 'visual',
    icon: '🔍',
    color: 'bg-green-500',
  },
  {
    id: 'word-builder',
    title: 'Kelime Oluştur',
    description: 'Harflerden anlamlı kelimeler oluştur',
    difficulty: 'orta',
    type: 'phonemic',
    icon: '🏗️',
    color: 'bg-purple-500',
  },
  {
    id: 'memory-cards',
    title: 'Hafıza Kartları',
    description: 'Eşleşen harf çiftlerini bul',
    difficulty: 'orta',
    type: 'memory',
    icon: '🃏',
    color: 'bg-orange-500',
  },
  {
    id: 'speed-reading',
    title: 'Hızlı Okuma',
    description: 'Kelimeleri hızlıca tanı ve oku',
    difficulty: 'zor',
    type: 'visual',
    icon: '⚡',
    color: 'bg-red-500',
  },
  {
    id: 'syllable-split',
    title: 'Hece Ayırma',
    description: 'Kelimeleri hecelerine ayır',
    difficulty: 'orta',
    type: 'phonemic',
    icon: '✂️',
    color: 'bg-pink-500',
  },
];

export default function Egzersizler() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'completed'>('menu');
  const [score, setScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const totalRounds = 5;

  // Kafiye Eşleştirme Oyunu
  const [rhymeGame, setRhymeGame] = useState({
    words: ['kedi', 'top', 'masa', 'araba'],
    rhymes: ['bedi', 'kop', 'kasa', 'araba'],
    selected: null as number | null,
    matched: [] as number[],
  });

  // Harf Avı Oyunu
  const [letterHunt, setLetterHunt] = useState({
    target: 'b',
    letters: ['b', 'd', 'p', 'b', 'q', 'b', 'd', 'b'],
    found: [] as number[],
  });

  const startExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setGameState('playing');
    setScore(0);
    setCurrentRound(1);
    
    // Oyun state'lerini sıfırla
    if (exercise.id === 'rhyme-match') {
      setRhymeGame({
        words: ['kedi', 'top', 'masa', 'araba'],
        rhymes: ['bedi', 'kop', 'kasa', 'araba'],
        selected: null,
        matched: [],
      });
    } else if (exercise.id === 'letter-hunt') {
      const letters = ['b', 'd', 'p', 'q'];
      const target = letters[Math.floor(Math.random() * letters.length)];
      const gameLetters = Array(12).fill(0).map(() => 
        Math.random() > 0.6 ? target : letters[Math.floor(Math.random() * letters.length)]
      );
      setLetterHunt({
        target,
        letters: gameLetters,
        found: [],
      });
    }
  };

  const handleRhymeClick = (index: number, isWord: boolean) => {
    if (rhymeGame.matched.includes(index)) return;
    
    if (rhymeGame.selected === null) {
      setRhymeGame({ ...rhymeGame, selected: index });
    } else {
      // Check match
      const word = isWord ? rhymeGame.words[index] : rhymeGame.words[rhymeGame.selected];
      const rhyme = isWord ? rhymeGame.rhymes[rhymeGame.selected] : rhymeGame.rhymes[index];
      
      if (word.slice(1) === rhyme.slice(1)) {
        setScore(score + 10);
        setRhymeGame({
          ...rhymeGame,
          matched: [...rhymeGame.matched, index, rhymeGame.selected],
          selected: null,
        });
        
        if (rhymeGame.matched.length + 2 >= rhymeGame.words.length * 2) {
          setTimeout(() => setGameState('completed'), 500);
        }
      } else {
        setRhymeGame({ ...rhymeGame, selected: null });
      }
    }
  };

  const handleLetterClick = (index: number) => {
    if (letterHunt.found.includes(index)) return;
    
    if (letterHunt.letters[index] === letterHunt.target) {
      setScore(score + 5);
      setLetterHunt({
        ...letterHunt,
        found: [...letterHunt.found, index],
      });
      
      const targetCount = letterHunt.letters.filter(l => l === letterHunt.target).length;
      if (letterHunt.found.length + 1 >= targetCount) {
        setTimeout(() => setGameState('completed'), 500);
      }
    } else {
      setScore(Math.max(0, score - 2));
    }
  };

  const renderGame = () => {
    if (!selectedExercise) return null;

    switch (selectedExercise.id) {
      case 'rhyme-match':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Kafiyeli kelimeleri eşleştir!</h3>
              <p className="text-muted-foreground">Aynı sesleri içeren kelimeleri bul</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-center">Kelimeler</p>
                {rhymeGame.words.map((word, index) => (
                  <motion.button
                    key={`word-${index}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleRhymeClick(index, true)}
                    disabled={rhymeGame.matched.includes(index)}
                    className={`w-full p-4 rounded-lg font-semibold text-lg transition-all ${
                      rhymeGame.matched.includes(index)
                        ? 'bg-green-500 text-white'
                        : rhymeGame.selected === index
                        ? 'bg-blue-500 text-white'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    {word}
                  </motion.button>
                ))}
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-semibold text-center">Kafiyeler</p>
                {rhymeGame.rhymes.map((rhyme, index) => (
                  <motion.button
                    key={`rhyme-${index}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleRhymeClick(index, false)}
                    disabled={rhymeGame.matched.includes(index)}
                    className={`w-full p-4 rounded-lg font-semibold text-lg transition-all ${
                      rhymeGame.matched.includes(index)
                        ? 'bg-green-500 text-white'
                        : rhymeGame.selected === index
                        ? 'bg-blue-500 text-white'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    {rhyme}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'letter-hunt':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">
                <span className="text-4xl font-bold text-primary">{letterHunt.target.toUpperCase()}</span> harfini bul!
              </h3>
              <p className="text-muted-foreground">
                Bulduğun: {letterHunt.found.length} / {letterHunt.letters.filter(l => l === letterHunt.target).length}
              </p>
            </div>
            
            <div className="grid grid-cols-4 gap-3">
              {letterHunt.letters.map((letter, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleLetterClick(index)}
                  disabled={letterHunt.found.includes(index)}
                  className={`aspect-square rounded-lg text-4xl font-bold transition-all ${
                    letterHunt.found.includes(index)
                      ? 'bg-green-500 text-white'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {letterHunt.found.includes(index) ? '✓' : letter}
                </motion.button>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <p className="text-2xl mb-4">🚧</p>
            <p className="text-lg font-semibold">Bu oyun yakında gelecek!</p>
            <p className="text-muted-foreground mt-2">Şimdilik diğer oyunları dene</p>
          </div>
        );
    }
  };

  if (gameState === 'completed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <Card>
          <CardContent className="pt-12 pb-12 text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
            >
              <Trophy className="h-24 w-24 mx-auto text-yellow-500" />
            </motion.div>
            
            <div>
              <h2 className="text-3xl font-bold mb-2">Tebrikler! 🎉</h2>
              <p className="text-muted-foreground">Egzersizi tamamladın!</p>
            </div>
            
            <div className="bg-muted rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-2">Toplam Puan</p>
              <p className="text-5xl font-bold text-primary">{score}</p>
            </div>
            
            <div className="flex gap-3 justify-center">
              <Button onClick={() => startExercise(selectedExercise!)} size="lg">
                Tekrar Oyna
              </Button>
              <Button onClick={() => setGameState('menu')} variant="outline" size="lg">
                Ana Menü
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (gameState === 'playing' && selectedExercise) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 ${selectedExercise.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {selectedExercise.icon}
                </div>
                <div>
                  <CardTitle>{selectedExercise.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{selectedExercise.description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Puan</p>
                <p className="text-2xl font-bold">{score}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {renderGame()}
            
            <div className="mt-6 flex justify-center">
              <Button onClick={() => setGameState('menu')} variant="outline">
                Geri Dön
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="h-8 w-8 text-yellow-500" />
          <h1 className="text-4xl font-bold">Günlük Egzersizler</h1>
          <Sparkles className="h-8 w-8 text-yellow-500" />
        </div>
        <p className="text-xl text-muted-foreground">
          Eğlenceli oyunlarla okuma becerilerini geliştir!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {exercises.map((exercise, index) => (
          <motion.div
            key={exercise.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer" onClick={() => startExercise(exercise)}>
              <CardContent className="pt-6 space-y-4">
                <div className={`w-16 h-16 ${exercise.color} rounded-xl flex items-center justify-center text-4xl mx-auto`}>
                  {exercise.icon}
                </div>
                
                <div className="text-center space-y-2">
                  <h3 className="font-semibold text-lg">{exercise.title}</h3>
                  <p className="text-sm text-muted-foreground">{exercise.description}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge variant={
                    exercise.difficulty === 'kolay' ? 'default' :
                    exercise.difficulty === 'orta' ? 'secondary' : 'destructive'
                  }>
                    {exercise.difficulty.toUpperCase()}
                  </Badge>
                  
                  <div className="flex gap-1">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= (exercise.difficulty === 'kolay' ? 1 : exercise.difficulty === 'orta' ? 2 : 3)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                <Button className="w-full" size="lg">
                  Başla
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-xl p-8"
      >
        <div className="flex items-start gap-4">
          <Target className="h-8 w-8 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-lg mb-2">💡 İpucu</h3>
            <p className="text-muted-foreground">
              Her gün en az 10-15 dakika egzersiz yapmak, okuma becerilerini geliştirmede çok etkilidir. 
              Kolay seviyeden başlayıp yavaş yavaş zorluğu artırabilirsin!
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
