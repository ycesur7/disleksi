'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTestStore } from '@/store/test-store';
import ResultChart from '@/components/ResultChart';
import { Download, Trash2, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { TestResult } from '@/types';

export default function Results() {
  const { results } = useTestStore();

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'düşük':
        return 'bg-green-500';
      case 'orta':
        return 'bg-yellow-500';
      case 'yüksek':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'düşük':
        return <CheckCircle className="h-5 w-5" />;
      case 'orta':
        return <AlertTriangle className="h-5 w-5" />;
      case 'yüksek':
        return <AlertCircle className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const downloadPDF = async (result: TestResult) => {
    try {
      const { generatePDF } = await import('@/lib/pdf-generator');
      await generatePDF(result);
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
      alert('PDF oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  if (results.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto text-center space-y-6"
      >
        <Card>
          <CardContent className="pt-12 pb-12 space-y-4">
            <div className="text-6xl">📊</div>
            <h2 className="text-2xl font-semibold">Henüz Test Sonucun Yok</h2>
            <p className="text-muted-foreground">
              Test çözdükten sonra sonuçların burada görünecek
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button onClick={() => window.location.href = '/disleksi'}>
                Disleksi Testi
              </Button>
              <Button onClick={() => window.location.href = '/disgrafi'} variant="outline">
                Disgrafi Testi
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Test Sonuçlarım</h1>
        <p className="text-muted-foreground">
          Toplam {results.length} test sonucu
        </p>
      </motion.div>

      <div className="grid gap-6">
        {results.map((result, index) => (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-2xl capitalize">
                        {result.type} Testi
                      </CardTitle>
                      <Badge className={getRiskColor(result.riskLevel)}>
                        <span className="flex items-center gap-1">
                          {getRiskIcon(result.riskLevel)}
                          {result.riskLevel.toUpperCase()} RİSK
                        </span>
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(result.timestamp).toLocaleDateString('tr-TR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => downloadPDF(result)}
                      title="PDF İndir"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="text-center p-6 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Genel Skor</p>
                      <p className="text-5xl font-bold">{Math.round(result.score)}</p>
                      <p className="text-sm text-muted-foreground mt-2">/ 100</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-semibold">Detaylı Analiz</h3>
                      {Object.entries(result.details).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-sm capitalize">{key}</span>
                          <span className="font-semibold">{Math.round(value as number)}/100</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-4">Performans Grafiği</h3>
                    <ResultChart result={result} />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <h4 className="font-semibold mb-2">📋 Öneriler</h4>
                  <ul className="text-sm space-y-1">
                    {result.riskLevel === 'yüksek' && (
                      <>
                        <li>• Bir uzmana danışmanızı öneririz</li>
                        <li>• Düzenli takip testleri yapılmalı</li>
                        <li>• Özel eğitim desteği faydalı olabilir</li>
                      </>
                    )}
                    {result.riskLevel === 'orta' && (
                      <>
                        <li>• Gelişim takibi önerilir</li>
                        <li>• Destekleyici aktiviteler yapılabilir</li>
                        <li>• 3-6 ay sonra tekrar test edilmeli</li>
                      </>
                    )}
                    {result.riskLevel === 'düşük' && (
                      <>
                        <li>• Gelişim normal seviyelerde</li>
                        <li>• Okuma ve yazma alışkanlıkları desteklenmeli</li>
                        <li>• Yıllık kontrol yeterli</li>
                      </>
                    )}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
