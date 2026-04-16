# DysDiag Web - Disleksi ve Disgrafi Tarama Platformu

5-8 yaş arası çocuklar için oyunlaştırılmış, ML destekli disleksi ve disgrafi risk tarama web uygulaması.

## 🎯 Özellikler

- **Disleksi Tarama**: Ses bilgisi, görsel ve işitsel becerileri ölçen oyunlaştırılmış testler
- **Disgrafi Tarama**: El yazısı analizi için dijital canvas ve görüntü yükleme
- **ML Entegrasyonu**: TensorFlow.js ile tarayıcı tabanlı makine öğrenmesi
- **Detaylı Raporlama**: DSM-5 kriterlerine dayalı risk analizi ve görselleştirme
- **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu
- **Dark Mode**: Göz dostu karanlık tema desteği
- **PWA Ready**: Progressive Web App özellikleri

## 🚀 Teknolojiler

- **Framework**: Next.js 15 (App Router)
- **Dil**: TypeScript
- **Stil**: Tailwind CSS + Shadcn/UI
- **State Management**: Zustand
- **Animasyon**: Framer Motion
- **Grafikler**: Recharts
- **ML**: TensorFlow.js
- **Deployment**: Vercel

## 📦 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Production sunucusunu başlat
npm start
```

## 🎮 Kullanım

1. Ana sayfadan test türünü seç (Disleksi veya Disgrafi)
2. Test talimatlarını oku ve başla
3. Soruları cevapla veya el yazısı örneği sağla
4. Sonuçları görüntüle ve PDF olarak indir

## 📊 Test Modülleri

### Disleksi Testi
- Fonemik farkındalık soruları
- Görsel harf tanıma
- İşitsel işleme becerileri
- Zaman bazlı performans ölçümü
- Sesli komut desteği (Web Speech API)

### Disgrafi Testi
- Dijital canvas ile yazı yazma
- Görüntü yükleme desteği
- 6 farklı tanısal kriter analizi:
  - Harf boyutu
  - Satır eğikliği
  - Boşluk tutarlılığı
  - Yazı basıncı
  - Tutarlılık
  - Okunabilirlik

## 🎨 Tasarım Prensipleri

- Minimal ve profesyonel arayüz
- Çocuk dostu renkler ve animasyonlar
- Erişilebilirlik standartlarına uyum
- Hızlı yükleme süreleri
- Sezgisel navigasyon

## 🔒 Gizlilik

- Tüm veriler tarayıcıda saklanır (localStorage)
- Sunucuya veri gönderilmez
- ML modelleri client-side çalışır
- GDPR uyumlu

## 📱 PWA Özellikleri

- Offline çalışma desteği
- Ana ekrana ekleme
- Push notification desteği (opsiyonel)

## 🚀 Deployment

Vercel ile otomatik deployment:

```bash
# Vercel CLI ile deploy
vercel

# Production deploy
vercel --prod
```

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 👥 Katkıda Bulunma

Katkılarınızı bekliyoruz! Pull request göndermekten çekinmeyin.

## 📞 İletişim

Sorularınız için issue açabilirsiniz.
