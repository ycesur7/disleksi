'use client';

import { useState } from 'react';
import { BookOpen, PenTool, TrendingUp, Brain, Sparkles, Target, Award, Users, Dumbbell, BookMarked } from 'lucide-react';
import TestCard from '@/components/TestCard';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTestStore } from '@/store/test-store';

export default function Home() {
  const { results } = useTestStore();
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const stats = [
    { icon: Users, label: 'Kullanıcı', value: '1000+', color: 'bg-blue-500' },
    { icon: Target, label: 'Test Tamamlandı', value: '5000+', color: 'bg-green-500' },
    { icon: Award, label: 'Başarı Oranı', value: '%95', color: 'bg-purple-500' },
    { icon: Brain, label: 'Doğruluk', value: '%92', color: 'bg-orange-500' },
  ];

  const features = [
    {
      icon: '🎮',
      title: 'Oyunlaştırılmış',
      description: 'Çocuklar için eğlenceli ve ilgi çekici test deneyimi',
    },
    {
      icon: '🤖',
      title: 'Yapay Zeka',
      description: 'Makine öğrenmesi ile hassas analiz',
    },
    {
      icon: '📊',
      title: 'Detaylı Raporlar',
      description: 'Kapsamlı analiz ve öneriler',
    },
    {
      icon: '⚡',
      title: 'Hızlı Sonuç',
      description: 'Anında değerlendirme ve geri bildirim',
    },
    {
      icon: '🔒',
      title: 'Güvenli',
      description: 'Verileriniz tarayıcınızda güvende',
    },
    {
      icon: '📱',
      title: 'Her Cihazda',
      description: 'Mobil, tablet ve masaüstü uyumlu',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <motion.section
        style={{ opacity, scale }}
        className="text-center space-y-6 py-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="inline-block"
        >
          <div className="relative">
            <Brain className="h-20 w-20 mx-auto text-primary" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-2 -right-2"
            >
              <Sparkles className="h-8 w-8 text-yellow-500" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1 className="text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Hoş Geldin! 🎮
          </h1>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto mt-4">
            Eğlenceli oyunlarla okuma ve yazma becerilerini keşfedelim
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex gap-3 justify-center flex-wrap"
        >
          <Badge variant="secondary" className="text-sm py-2 px-4">
            ✨ 15 Farklı Test Sorusu
          </Badge>
          <Badge variant="secondary" className="text-sm py-2 px-4">
            🎯 Gerçek Yazı Analizi
          </Badge>
          <Badge variant="secondary" className="text-sm py-2 px-4">
            📄 PDF Rapor
          </Badge>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            onHoverStart={() => setHoveredStat(index)}
            onHoverEnd={() => setHoveredStat(null)}
          >
            <Card className="relative overflow-hidden">
              <CardContent className="p-6 text-center">
                <motion.div
                  animate={{
                    scale: hoveredStat === index ? 1.2 : 1,
                    rotate: hoveredStat === index ? 360 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </motion.div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.section>

      {/* Test Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <TestCard
          title="Disleksi Testi"
          description="15 oyunlaştırılmış soru ile okuma becerilerini değerlendir"
          icon={BookOpen}
          href="/disleksi"
          color="bg-blue-500"
        />
        
        <TestCard
          title="Disgrafi Testi"
          description="Gerçek yazı analizi ile yazma becerilerini ölç"
          icon={PenTool}
          href="/disgrafi"
          color="bg-purple-500"
        />
        
        <TestCard
          title="Günlük Egzersizler"
          description="Eğlenceli oyunlarla becerilerini geliştir"
          icon={Dumbbell}
          href="/egzersizler"
          color="bg-orange-500"
        />
      </motion.div>

      {/* Additional Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <TestCard
          title="İlerleme Takibi"
          description={`${results.length} test sonucu ve detaylı istatistikler`}
          icon={TrendingUp}
          href="/ilerleme"
          color="bg-green-500"
        />
        
        <TestCard
          title="Bilgi Merkezi"
          description="Disleksi ve disgrafi hakkında her şey"
          icon={BookMarked}
          href="/bilgi"
          color="bg-pink-500"
        />
        
        <TestCard
          title="Sonuçlarım"
          description="Geçmiş test sonuçları ve PDF raporlar"
          icon={Award}
          href="/sonuclar"
          color="bg-cyan-500"
        />
      </motion.div>

      {/* Features Grid */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Neden DysDiag?</h2>
          <p className="text-muted-foreground">Modern teknoloji ile güvenilir tarama</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="text-5xl">{feature.icon}</div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-2xl p-8 md:p-12 space-y-8"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Nasıl Çalışır?</h2>
          <p className="text-muted-foreground">3 basit adımda test sonuçlarına ulaş</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              icon: '🎯',
              title: 'Test Seç',
              description: 'Disleksi veya Disgrafi testini seç ve başla',
            },
            {
              step: '2',
              icon: '🎮',
              title: 'Oyunu Oyna',
              description: 'Eğlenceli sorulara cevap ver veya yazı yaz',
            },
            {
              step: '3',
              icon: '📊',
              title: 'Sonuçları Gör',
              description: 'Detaylı analiz, grafik ve PDF rapor al',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="text-center space-y-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative inline-block"
                >
                  <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-4xl shadow-lg mx-auto">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                </motion.div>
                <h3 className="font-semibold text-xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              
              {index < 2 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                  className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent"
                  style={{ transformOrigin: 'left' }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center space-y-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white"
      >
        <h2 className="text-4xl font-bold">Hemen Başla!</h2>
        <p className="text-xl opacity-90 max-w-2xl mx-auto">
          Çocuğunuzun okuma ve yazma becerilerini değerlendirmek için sadece birkaç dakika ayırın
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <a
            href="/disleksi"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-shadow"
          >
            İlk Testini Yap 🚀
          </a>
        </motion.div>
      </motion.section>

      {/* TÜBİTAK 4006 Bilgisi */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center py-8 border-t"
      >
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <span className="text-2xl">🔬</span>
          <p className="text-sm">
            Bu proje <strong>TÜBİTAK 4006 Bilim Fuarları</strong> kapsamında hazırlanmıştır
          </p>
        </div>
      </motion.section>
    </div>
  );
}
