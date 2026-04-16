'use client';

import { BookOpen, PenTool, TrendingUp } from 'lucide-react';
import TestCard from '@/components/TestCard';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="space-y-12">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-5xl font-bold tracking-tight">
          Hoş Geldin! 🎮
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Eğlenceli oyunlarla okuma ve yazma becerilerini keşfedelim
        </p>
      </motion.section>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <TestCard
          title="Disleksi Testi"
          description="Ses ve harf oyunlarıyla okuma becerilerini değerlendir"
          icon={BookOpen}
          href="/disleksi"
          color="bg-blue-500"
        />
        
        <TestCard
          title="Disgrafi Testi"
          description="Yazı yazma ve çizim becerilerini ölç"
          icon={PenTool}
          href="/disgrafi"
          color="bg-purple-500"
        />
        
        <TestCard
          title="Sonuçlarım"
          description="Geçmiş test sonuçlarını ve ilerlemeyi gör"
          icon={TrendingUp}
          href="/sonuclar"
          color="bg-green-500"
        />
      </motion.div>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="bg-muted/50 rounded-lg p-8 space-y-4"
      >
        <h2 className="text-2xl font-semibold">Nasıl Çalışır?</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-4xl">🎯</div>
            <h3 className="font-semibold">1. Test Seç</h3>
            <p className="text-sm text-muted-foreground">
              Disleksi veya Disgrafi testini seç
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-4xl">🎮</div>
            <h3 className="font-semibold">2. Oyunu Oyna</h3>
            <p className="text-sm text-muted-foreground">
              Eğlenceli sorulara cevap ver
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-4xl">📊</div>
            <h3 className="font-semibold">3. Sonuçları Gör</h3>
            <p className="text-sm text-muted-foreground">
              Detaylı analiz ve öneriler al
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
