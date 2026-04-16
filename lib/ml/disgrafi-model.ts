import * as tf from '@tensorflow/tfjs';
import { DisgrafiAnalysis, TestResult } from '@/types';

export async function analyzeHandwriting(
  imageData: ImageData
): Promise<DisgrafiAnalysis> {
  // Basitleştirilmiş analiz - gerçek projede CNN modeli kullanılacak
  const analysis: DisgrafiAnalysis = {
    letterSize: Math.random() * 100,
    lineSlant: Math.random() * 100,
    spacing: Math.random() * 100,
    pressure: Math.random() * 100,
    consistency: Math.random() * 100,
    legibility: Math.random() * 100,
  };

  return analysis;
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
