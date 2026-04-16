# 🚀 Quick Start Guide - DysDiag Web

## Hızlı Başlangıç (5 dakika)

### 1. Projeyi Çalıştır

```bash
cd dysdiag-web
npm install
npm run dev
```

Tarayıcıda aç: http://localhost:3000

### 2. Test Et

1. Ana sayfada "Disleksi Testi" veya "Disgrafi Testi" seç
2. Testi tamamla
3. Sonuçları "Sonuçlarım" sayfasında gör

## Proje Yapısı

```
dysdiag-web/
├── app/                    # Next.js App Router sayfaları
│   ├── page.tsx           # Ana sayfa
│   ├── disleksi/          # Disleksi test sayfası
│   ├── disgrafi/          # Disgrafi test sayfası
│   └── sonuclar/          # Sonuçlar sayfası
├── components/            # React bileşenleri
│   ├── ui/               # Shadcn UI bileşenleri
│   ├── Header.tsx        # Header bileşeni
│   ├── TestCard.tsx      # Test kartı bileşeni
│   └── ResultChart.tsx   # Sonuç grafiği
├── lib/                   # Utility fonksiyonlar
│   └── ml/               # ML modelleri
│       ├── disleksi-model.ts
│       └── disgrafi-model.ts
├── store/                 # Zustand state management
│   └── test-store.ts
├── types/                 # TypeScript type tanımları
│   └── index.ts
└── public/               # Statik dosyalar
```

## Temel Komutlar

```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Production sunucusu
npm start

# Type check
npm run type-check

# Lint
npm run lint

# Temizlik
npm run clean
```

## Özelleştirme

### Renk Teması Değiştir

`app/globals.css` dosyasında:

```css
:root {
  --primary: oklch(0.205 0 0);  /* Ana renk */
  --secondary: oklch(0.97 0 0); /* İkincil renk */
  /* ... */
}
```

### Yeni Soru Ekle

`lib/ml/disleksi-model.ts` dosyasında:

```typescript
export const disleksiQuestions: DisleksiQuestion[] = [
  {
    id: '6',
    type: 'phonemic',
    question: 'Yeni soru?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 0,
    timeLimit: 10000,
  },
  // ...
];
```

### Skorlama Algoritması

`lib/ml/disleksi-model.ts` içinde `calculateDisleksiScore` fonksiyonunu düzenle.

## Fuar Demosu İçin

### Demo Verisi Ekle

```typescript
// store/test-store.ts içinde
const demoResults: TestResult[] = [
  {
    id: 'demo-1',
    type: 'disleksi',
    score: 85,
    riskLevel: 'düşük',
    details: { phonemic: 90, visual: 85, auditory: 80 },
    timestamp: new Date(),
  },
];
```

### Hızlı Demo Modu

Test sürelerini kısalt:

```typescript
// lib/ml/disleksi-model.ts
timeLimit: 5000, // 10000'den 5000'e düşür
```

## Deployment

### Vercel (En Kolay)

```bash
# Vercel CLI yükle
npm i -g vercel

# Deploy et
vercel

# Production
vercel --prod
```

### GitHub + Vercel

1. GitHub'a push et
2. vercel.com'da "Import Project"
3. Repository'yi seç
4. Deploy!

## Sorun Giderme

### Port zaten kullanımda

```bash
# Farklı port kullan
npm run dev -- -p 3001
```

### Build hatası

```bash
# Cache temizle
npm run clean
npm install
npm run build
```

### Type hatası

```bash
# Type check yap
npm run type-check
```

## Yararlı Linkler

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com)
- [Framer Motion](https://www.framer.com/motion)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [Zustand](https://zustand-demo.pmnd.rs)

## Destek

Sorun mu yaşıyorsun?

1. README.md'yi oku
2. FEATURES.md'de özellik listesine bak
3. DEPLOYMENT.md'de deployment rehberine bak
4. GitHub Issues aç

## Sonraki Adımlar

- [ ] Daha fazla test sorusu ekle
- [ ] PDF export özelliği ekle
- [ ] Gerçek ML modeli entegre et
- [ ] Animasyonları iyileştir
- [ ] Tablet için optimize et
- [ ] Demo verisi hazırla
- [ ] Fuar posterini hazırla

## Hızlı Test Senaryoları

### Senaryo 1: Başarılı Test
1. Disleksi testine gir
2. Tüm soruları doğru cevapla
3. Sonuçlarda "Düşük Risk" gör

### Senaryo 2: Disgrafi Testi
1. Disgrafi testine gir
2. Canvas'a yazı yaz
3. "Analiz Et" butonuna tıkla
4. Sonuçları gör

### Senaryo 3: Dark Mode
1. Header'daki ay/güneş ikonuna tıkla
2. Tema değişimini gör

## Performance Tips

- Lighthouse score: > 90
- First load: < 2s
- Images: WebP format
- Fonts: Preloaded
- CSS: Tailwind purge aktif

## Güvenlik

- XSS koruması: ✅
- CSRF koruması: ✅
- HTTPS: ✅ (Vercel)
- Headers: ✅ (vercel.json)

Başarılar! 🎉
