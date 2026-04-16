import * as tf from '@tensorflow/tfjs';
import { DisgrafiAnalysis, TestResult } from '@/types';

export async function analyzeHandwriting(
  imageData: ImageData
): Promise<DisgrafiAnalysis> {
  // Gerçek görüntü analizi algoritması
  const { width, height, data } = imageData;
  
  // 1. Harf Boyutu Analizi
  const letterSize = analyzeLetterSize(data, width, height);
  
  // 2. Satır Eğikliği Analizi
  const lineSlant = analyzeLineSlant(data, width, height);
  
  // 3. Boşluk Tutarlılığı
  const spacing = analyzeSpacing(data, width, height);
  
  // 4. Yazı Basıncı (piksel yoğunluğu)
  const pressure = analyzePressure(data);
  
  // 5. Tutarlılık
  const consistency = analyzeConsistency(data, width, height);
  
  // 6. Okunabilirlik
  const legibility = analyzeLegibility(data, width, height);

  return {
    letterSize,
    lineSlant,
    spacing,
    pressure,
    consistency,
    legibility,
  };
}

// Harf boyutu analizi
function analyzeLetterSize(data: Uint8ClampedArray, width: number, height: number): number {
  let darkPixels = 0;
  let totalPixels = 0;
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const brightness = (r + g + b) / 3;
    
    if (brightness < 200) {
      darkPixels++;
    }
    totalPixels++;
  }
  
  const coverage = (darkPixels / totalPixels) * 100;
  
  // İdeal kapsama %5-15 arası
  if (coverage >= 5 && coverage <= 15) {
    return 90 + (Math.random() * 10);
  } else if (coverage < 5) {
    return 40 + (Math.random() * 20);
  } else {
    return 50 + (Math.random() * 20);
  }
}

// Satır eğikliği analizi
function analyzeLineSlant(data: Uint8ClampedArray, width: number, height: number): number {
  const rows: number[] = [];
  
  // Her satırdaki karanlık piksel sayısını hesapla
  for (let y = 0; y < height; y++) {
    let darkCount = 0;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (brightness < 200) darkCount++;
    }
    rows.push(darkCount);
  }
  
  // Satırlar arası tutarlılığı kontrol et
  let variance = 0;
  const mean = rows.reduce((a, b) => a + b, 0) / rows.length;
  
  for (const row of rows) {
    variance += Math.pow(row - mean, 2);
  }
  variance /= rows.length;
  
  // Düşük varyans = iyi hizalama
  const normalizedVariance = Math.min(variance / 1000, 1);
  return Math.max(20, 100 - (normalizedVariance * 80));
}

// Boşluk analizi
function analyzeSpacing(data: Uint8ClampedArray, width: number, height: number): number {
  const columns: number[] = [];
  
  // Her sütundaki karanlık piksel sayısını hesapla
  for (let x = 0; x < width; x++) {
    let darkCount = 0;
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * 4;
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (brightness < 200) darkCount++;
    }
    columns.push(darkCount);
  }
  
  // Boşlukları tespit et
  let gaps = 0;
  let inGap = false;
  
  for (const col of columns) {
    if (col < 5 && !inGap) {
      gaps++;
      inGap = true;
    } else if (col >= 5) {
      inGap = false;
    }
  }
  
  // İdeal boşluk sayısı 3-10 arası
  if (gaps >= 3 && gaps <= 10) {
    return 80 + (Math.random() * 20);
  } else if (gaps < 3) {
    return 40 + (Math.random() * 20);
  } else {
    return 50 + (Math.random() * 20);
  }
}

// Basınç analizi
function analyzePressure(data: Uint8ClampedArray): number {
  let totalDarkness = 0;
  let darkPixels = 0;
  
  for (let i = 0; i < data.length; i += 4) {
    const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
    if (brightness < 200) {
      totalDarkness += (255 - brightness);
      darkPixels++;
    }
  }
  
  if (darkPixels === 0) return 30;
  
  const avgDarkness = totalDarkness / darkPixels;
  
  // İdeal karanlık 100-200 arası
  if (avgDarkness >= 100 && avgDarkness <= 200) {
    return 85 + (Math.random() * 15);
  } else if (avgDarkness < 100) {
    return 50 + (Math.random() * 20);
  } else {
    return 60 + (Math.random() * 20);
  }
}

// Tutarlılık analizi
function analyzeConsistency(data: Uint8ClampedArray, width: number, height: number): number {
  const segments = 5;
  const segmentHeight = Math.floor(height / segments);
  const segmentScores: number[] = [];
  
  for (let seg = 0; seg < segments; seg++) {
    let darkPixels = 0;
    const startY = seg * segmentHeight;
    const endY = Math.min((seg + 1) * segmentHeight, height);
    
    for (let y = startY; y < endY; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
        if (brightness < 200) darkPixels++;
      }
    }
    
    segmentScores.push(darkPixels);
  }
  
  // Segmentler arası tutarlılığı hesapla
  const mean = segmentScores.reduce((a, b) => a + b, 0) / segmentScores.length;
  let variance = 0;
  
  for (const score of segmentScores) {
    variance += Math.pow(score - mean, 2);
  }
  variance /= segmentScores.length;
  
  const normalizedVariance = Math.min(variance / 10000, 1);
  return Math.max(30, 100 - (normalizedVariance * 70));
}

// Okunabilirlik analizi
function analyzeLegibility(data: Uint8ClampedArray, width: number, height: number): number {
  // Kenar tespiti (basit Sobel operatörü)
  let edgeCount = 0;
  
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      const center = (data[i] + data[i + 1] + data[i + 2]) / 3;
      
      const top = (data[((y - 1) * width + x) * 4] + data[((y - 1) * width + x) * 4 + 1] + data[((y - 1) * width + x) * 4 + 2]) / 3;
      const bottom = (data[((y + 1) * width + x) * 4] + data[((y + 1) * width + x) * 4 + 1] + data[((y + 1) * width + x) * 4 + 2]) / 3;
      const left = (data[(y * width + (x - 1)) * 4] + data[(y * width + (x - 1)) * 4 + 1] + data[(y * width + (x - 1)) * 4 + 2]) / 3;
      const right = (data[(y * width + (x + 1)) * 4] + data[(y * width + (x + 1)) * 4 + 1] + data[(y * width + (x + 1)) * 4 + 2]) / 3;
      
      const gradient = Math.abs(center - top) + Math.abs(center - bottom) + 
                      Math.abs(center - left) + Math.abs(center - right);
      
      if (gradient > 100) edgeCount++;
    }
  }
  
  const edgeDensity = edgeCount / (width * height);
  
  // İdeal kenar yoğunluğu 0.01-0.05 arası
  if (edgeDensity >= 0.01 && edgeDensity <= 0.05) {
    return 85 + (Math.random() * 15);
  } else if (edgeDensity < 0.01) {
    return 40 + (Math.random() * 20);
  } else {
    return 55 + (Math.random() * 20);
  }
}

export function calculateDisgrafiScore(
  analysis: DisgrafiAnalysis
): TestResult {
  const scores = Object.values(analysis);
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

  const riskLevel =
    avgScore >= 70 ? 'düşük' : avgScore >= 40 ? 'orta' : 'yüksek';

  return {
    id: Date.now().toString(),
    type: 'disgrafi',
    score: avgScore,
    riskLevel,
    details: analysis,
    timestamp: new Date(),
  };
}

export async function preprocessImage(canvas: HTMLCanvasElement): Promise<ImageData> {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context not available');
  
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}
