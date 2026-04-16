'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTestStore } from '@/store/test-store';
import { analyzeHandwriting, calculateDisgrafiScore, preprocessImage } from '@/lib/ml/disgrafi-model';
import { useRouter } from 'next/navigation';
import { Eraser, Download, Upload, Loader2 } from 'lucide-react';

export default function DisgrafiTest() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const { startTest, saveResult } = useTestStore();

  useEffect(() => {
    startTest('disgrafi');
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const handleAnalyze = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setAnalyzing(true);
    try {
      const imageData = await preprocessImage(canvas);
      const analysis = await analyzeHandwriting(imageData);
      const result = calculateDisgrafiScore(analysis);
      saveResult(result);
      router.push('/sonuclar');
    } catch (error) {
      console.error('Analiz hatası:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center">Disgrafi Tarama Testi</CardTitle>
            <p className="text-center text-muted-foreground">
              Aşağıdaki alana yazı yaz veya el yazısı örneği yükle
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs defaultValue="draw" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="draw">✏️ Çiz</TabsTrigger>
                <TabsTrigger value="upload">📤 Yükle</TabsTrigger>
              </TabsList>
              
              <TabsContent value="draw" className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-4 bg-muted/20">
                  <canvas
                    ref={canvasRef}
                    width={800}
                    height={400}
                    className="w-full border-2 border-border rounded bg-white cursor-crosshair"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={clearCanvas} className="flex-1">
                    <Eraser className="h-4 w-4 mr-2" />
                    Temizle
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="upload" className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center space-y-4">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-lg font-semibold">El yazısı örneği yükle</p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG veya JPEG formatında
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" asChild>
                      <span>Dosya Seç</span>
                    </Button>
                  </label>
                </div>
                
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={400}
                  className="w-full border-2 border-border rounded bg-white"
                />
              </TabsContent>
            </Tabs>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <p className="text-sm font-semibold mb-2">💡 İpucu:</p>
              <p className="text-sm">
                En iyi sonuç için şu cümleyi yaz: "Bugün hava çok güzel"
              </p>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full"
              size="lg"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Analiz Ediliyor...
                </>
              ) : (
                'Analiz Et 🔍'
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
