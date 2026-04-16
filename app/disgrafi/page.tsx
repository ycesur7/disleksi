'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTestStore } from '@/store/test-store';
import { analyzeHandwriting, calculateDisgrafiScore, preprocessImage } from '@/lib/ml/disgrafi-model';
import { useRouter } from 'next/navigation';
import { Eraser, Download, Upload, Loader2, Pencil, Palette } from 'lucide-react';

export default function DisgrafiTest() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [lineWidth, setLineWidth] = useState(3);
  const [color, setColor] = useState('#000000');
  const { startTest, saveResult } = useTestStore();
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    startTest('disgrafi');
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
      }
    }
  }, [color, lineWidth]);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const coords = getCoordinates(e);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
      setLastPos(coords);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const coords = getCoordinates(e);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
      setLastPos(coords);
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
      alert('Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.');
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
            
            // Resmi canvas'a sığdır
            const scale = Math.min(
              canvas.width / img.width,
              canvas.height / img.height
            );
            const x = (canvas.width - img.width * scale) / 2;
            const y = (canvas.height - img.height * scale) / 2;
            
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'el-yazisi.png';
      link.href = url;
      link.click();
    }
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
                {/* Çizim Araçları */}
                <div className="flex gap-4 items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex gap-2 items-center">
                    <Pencil className="h-4 w-4" />
                    <span className="text-sm font-medium">Kalem Kalınlığı:</span>
                    <div className="flex gap-2">
                      {[2, 3, 5, 8].map((width) => (
                        <button
                          key={width}
                          onClick={() => setLineWidth(width)}
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                            lineWidth === width ? 'border-primary bg-primary/10' : 'border-border'
                          }`}
                        >
                          <div
                            className="rounded-full bg-black"
                            style={{ width: width * 2, height: width * 2 }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2 items-center">
                    <Palette className="h-4 w-4" />
                    <div className="flex gap-2">
                      {['#000000', '#3b82f6', '#ef4444', '#22c55e'].map((c) => (
                        <button
                          key={c}
                          onClick={() => setColor(c)}
                          className={`w-8 h-8 rounded-full border-2 ${
                            color === c ? 'border-primary scale-110' : 'border-border'
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-2 border-dashed rounded-lg p-4 bg-muted/20">
                  <canvas
                    ref={canvasRef}
                    width={800}
                    height={400}
                    className="w-full border-2 border-border rounded bg-white cursor-crosshair touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={clearCanvas} className="flex-1">
                    <Eraser className="h-4 w-4 mr-2" />
                    Temizle
                  </Button>
                  <Button variant="outline" onClick={downloadCanvas} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    İndir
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

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
              <p className="text-sm font-semibold">💡 İpuçları:</p>
              <ul className="text-sm space-y-1">
                <li>• En iyi sonuç için şu cümleyi yaz: "Bugün hava çok güzel"</li>
                <li>• Normal yazı hızınızda yazın</li>
                <li>• Tablet veya stylus kullanıyorsanız daha iyi sonuç alırsınız</li>
                <li>• Yazınız en az 3-4 kelime içermelidir</li>
              </ul>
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
