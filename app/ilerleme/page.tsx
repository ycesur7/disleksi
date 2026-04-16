'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTestStore } from '@/store/test-store';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Calendar, Award, Target, Flame, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Ilerleme() {
  const { results } = useTestStore();
  
  // Test sonuçlarını tarihe göre sırala
  const sortedResults = [...results].sort((a, b) => 
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  // Grafik verisi hazırla
  const chartData = sortedResults.map((result, index) => ({
    test: `Test ${index + 1}`,
    skor: Math.round(result.score),
    tarih: new Date(result.timestamp).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
    tip: result.type === 'disleksi' ? 'Disleksi' : 'Disgrafi',
  }));

  // İstatistikler
  const stats = {
    totalTests: results.length,
    avgScore: results.length > 0 
      ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
      : 0,
    bestScore: results.length > 0
      ? Math.round(Math.max(...results.map(r => r.score)))
      : 0,
    improvement: results.length >= 2
      ? Math.round(results[results.length - 1].score - results[0].score)
      : 0,
    streak: Math.min(results.length, 7), // Basit streak hesabı
    disleksiCount: results.filter(r => r.type === 'disleksi').length,
    disgrafiCount: results.filter(r => r.type === 'disgrafi').length,
  };

  // Kategori bazlı performans
  const categoryPerformance = results.length > 0 ? (() => {
    const categories: Record<string, number[]> = {};
    
    results.forEach(result => {
      Object.entries(result.details).forEach(([key, value]) => {
        if (!categories[key]) categories[key] = [];
        categories[key].push(value as number);
      });
    });

    return Object.entries(categories).map(([key, values]) => ({
      kategori: key.charAt(0).toUpperCase() + key.slice(1),
      ortalama: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
    }));
  })() : [];

  // Rozetler
  const badges = [
    { 
      id: 'first-test', 
      title: 'İlk Adım', 
      description: 'İlk testini tamamladın',
      icon: '🎯',
      unlocked: stats.totalTests >= 1,
    },
    { 
      id: 'five-tests', 
      title: 'Kararlı', 
      description: '5 test tamamladın',
      icon: '🏆',
      unlocked: stats.totalTests >= 5,
    },
    { 
      id: 'high-score', 
      title: 'Yıldız', 
      description: '80+ puan aldın',
      icon: '⭐',
      unlocked: stats.bestScore >= 80,
    },
    { 
      id: 'streak', 
      title: 'Ateşli', 
      description: '7 gün üst üste',
      icon: '🔥',
      unlocked: stats.streak >= 7,
    },
    { 
      id: 'both-tests', 
      title: 'Çok Yönlü', 
      description: 'Her iki testi de tamamladın',
      icon: '🎨',
      unlocked: stats.disleksiCount > 0 && stats.disgrafiCount > 0,
    },
    { 
      id: 'improvement', 
      title: 'Gelişen', 
      description: '10+ puan iyileştirme',
      icon: '📈',
      unlocked: stats.improvement >= 10,
    },
  ];

  if (results.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="pt-12 pb-12 text-center space-y-4">
            <div className="text-6xl">📊</div>
            <h2 className="text-2xl font-semibold">Henüz Test Sonucun Yok</h2>
            <p className="text-muted-foreground">
              Test çözdükten sonra ilerleme takibini burada görebilirsin
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <a href="/disleksi" className="inline-block">
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition">
                  Disleksi Testi
                </button>
              </a>
              <a href="/disgrafi" className="inline-block">
                <button className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:opacity-90 transition">
                  Disgrafi Testi
                </button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-4xl font-bold">İlerleme Takibi</h1>
        <p className="text-xl text-muted-foreground">
          Performansını izle ve gelişimini gör
        </p>
      </motion.div>

      {/* İstatistik Kartları */}
      <div className="grid md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Toplam Test</p>
                  <p className="text-3xl font-bold">{stats.totalTests}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ortalama Skor</p>
                  <p className="text-3xl font-bold">{stats.avgScore}</p>
                </div>
                <Target className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En İyi Skor</p>
                  <p className="text-3xl font-bold">{stats.bestScore}</p>
                </div>
                <Award className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">İyileştirme</p>
                  <p className={`text-3xl font-bold ${stats.improvement >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {stats.improvement >= 0 ? '+' : ''}{stats.improvement}
                  </p>
                </div>
                <TrendingUp className={`h-8 w-8 ${stats.improvement >= 0 ? 'text-green-500' : 'text-red-500'}`} />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Skor Grafiği */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Skor Gelişimi</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tarih" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="skor" 
                  stroke="#3b82f6" 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Kategori Performansı */}
      {categoryPerformance.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Kategori Bazlı Performans</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="kategori" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="ortalama" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Rozetler */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Başarı Rozetleri</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    badge.unlocked
                      ? 'border-primary bg-primary/5'
                      : 'border-muted bg-muted/20 opacity-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-4xl">{badge.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{badge.title}</h4>
                        {badge.unlocked && (
                          <Badge variant="default" className="text-xs">
                            Kazanıldı
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Test Dağılımı */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid md:grid-cols-2 gap-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Test Dağılımı</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Disleksi Testleri</span>
                  <span className="text-sm text-muted-foreground">{stats.disleksiCount}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all"
                    style={{ width: `${(stats.disleksiCount / stats.totalTests) * 100}%` }}
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Disgrafi Testleri</span>
                  <span className="text-sm text-muted-foreground">{stats.disgrafiCount}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 transition-all"
                    style={{ width: `${(stats.disgrafiCount / stats.totalTests) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hedefler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  stats.totalTests >= 10 ? 'bg-green-500' : 'bg-muted'
                }`}>
                  {stats.totalTests >= 10 ? '✓' : '○'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">10 Test Tamamla</p>
                  <p className="text-xs text-muted-foreground">{stats.totalTests}/10</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  stats.avgScore >= 80 ? 'bg-green-500' : 'bg-muted'
                }`}>
                  {stats.avgScore >= 80 ? '✓' : '○'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">80+ Ortalama Skor</p>
                  <p className="text-xs text-muted-foreground">{stats.avgScore}/80</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  stats.disleksiCount > 0 && stats.disgrafiCount > 0 ? 'bg-green-500' : 'bg-muted'
                }`}>
                  {stats.disleksiCount > 0 && stats.disgrafiCount > 0 ? '✓' : '○'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Her İki Testi de Dene</p>
                  <p className="text-xs text-muted-foreground">
                    {stats.disleksiCount > 0 && stats.disgrafiCount > 0 ? 'Tamamlandı' : 'Devam ediyor'}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
