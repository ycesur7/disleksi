import jsPDF from 'jspdf';
import { TestResult } from '@/types';

export async function generatePDF(result: TestResult): Promise<void> {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  
  // Başlık
  pdf.setFillColor(59, 130, 246);
  pdf.rect(0, 0, pageWidth, 40, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(24);
  pdf.text('DysDiag Test Raporu', pageWidth / 2, 25, { align: 'center' });
  
  // Test Bilgileri
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(16);
  pdf.text(`${result.type === 'disleksi' ? 'Disleksi' : 'Disgrafi'} Tarama Testi`, 20, 60);
  
  pdf.setFontSize(12);
  pdf.text(`Tarih: ${new Date(result.timestamp).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })}`, 20, 70);
  
  pdf.text(`Test ID: ${result.id}`, 20, 80);
  
  // Genel Skor
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Genel Skor', 20, 100);
  
  // Skor kutusu
  const scoreColor = result.riskLevel === 'düşük' ? [34, 197, 94] : 
                     result.riskLevel === 'orta' ? [234, 179, 8] : [239, 68, 68];
  
  pdf.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
  pdf.roundedRect(20, 105, 60, 30, 3, 3, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(24);
  pdf.text(Math.round(result.score).toString(), 50, 125, { align: 'center' });
  
  pdf.setFontSize(10);
  pdf.text('/ 100', 50, 132, { align: 'center' });
  
  // Risk Seviyesi
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Risk Seviyesi', 100, 115);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  const riskText = result.riskLevel === 'düşük' ? 'DÜŞÜK RİSK' :
                   result.riskLevel === 'orta' ? 'ORTA RİSK' : 'YÜKSEK RİSK';
  pdf.setTextColor(scoreColor[0], scoreColor[1], scoreColor[2]);
  pdf.text(riskText, 100, 125);
  
  // Detaylı Analiz
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Detaylı Analiz', 20, 155);
  
  let yPos = 170;
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  
  Object.entries(result.details).forEach(([key, value]) => {
    const label = getDetailLabel(key);
    const score = Math.round(value as number);
    
    // Label
    pdf.text(label, 20, yPos);
    
    // Progress bar
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(80, yPos - 5, 100, 8);
    
    const barColor = score >= 70 ? [34, 197, 94] : score >= 40 ? [234, 179, 8] : [239, 68, 68];
    pdf.setFillColor(barColor[0], barColor[1], barColor[2]);
    pdf.rect(80, yPos - 5, (score / 100) * 100, 8, 'F');
    
    // Score text
    pdf.text(`${score}/100`, 185, yPos);
    
    yPos += 15;
  });
  
  // Öneriler
  yPos += 10;
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Öneriler', 20, yPos);
  
  yPos += 10;
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  
  const recommendations = getRecommendations(result.riskLevel);
  recommendations.forEach((rec) => {
    const lines = pdf.splitTextToSize(`• ${rec}`, pageWidth - 40);
    pdf.text(lines, 20, yPos);
    yPos += lines.length * 5 + 2;
  });
  
  // Footer
  pdf.setFontSize(8);
  pdf.setTextColor(128, 128, 128);
  pdf.text('Bu rapor bilgilendirme amaçlıdır. Kesin tanı için bir uzmana danışınız.', 
           pageWidth / 2, pageHeight - 20, { align: 'center' });
  
  pdf.text('DysDiag Web Platform - dysdiag.com', 
           pageWidth / 2, pageHeight - 15, { align: 'center' });
  
  // PDF'i indir
  pdf.save(`dysdiag-rapor-${result.id}.pdf`);
}

function getDetailLabel(key: string): string {
  const labels: Record<string, string> = {
    phonemic: 'Fonemik Farkındalık',
    visual: 'Görsel Algı',
    auditory: 'İşitsel İşleme',
    speed: 'Tepki Hızı',
    letterSize: 'Harf Boyutu',
    lineSlant: 'Satır Eğikliği',
    spacing: 'Boşluk Tutarlılığı',
    pressure: 'Yazı Basıncı',
    consistency: 'Tutarlılık',
    legibility: 'Okunabilirlik',
  };
  
  return labels[key] || key;
}

function getRecommendations(riskLevel: string): string[] {
  if (riskLevel === 'yüksek') {
    return [
      'Bir uzmana danışmanızı öneririz',
      'Düzenli takip testleri yapılmalı',
      'Özel eğitim desteği faydalı olabilir',
      'Okuma ve yazma egzersizleri yapılmalı',
      'Aile desteği çok önemlidir',
    ];
  } else if (riskLevel === 'orta') {
    return [
      'Gelişim takibi önerilir',
      'Destekleyici aktiviteler yapılabilir',
      '3-6 ay sonra tekrar test edilmeli',
      'Okuma alışkanlığı kazandırılmalı',
      'Yazı yazma pratikleri artırılmalı',
    ];
  } else {
    return [
      'Gelişim normal seviyelerde',
      'Okuma ve yazma alışkanlıkları desteklenmeli',
      'Yıllık kontrol yeterli',
      'Çeşitli kitaplar okutulmalı',
      'Yaratıcı yazma aktiviteleri teşvik edilmeli',
    ];
  }
}
