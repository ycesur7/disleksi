# DysDiag Web - Disleksi ve Disgrafi Tarama Platformu

5-8 yaş arası çocuklar için oyunlaştırılmış, ML destekli disleksi ve disgrafi risk tarama web uygulaması.

## 🎯 Özellikler

### Disleksi Tarama
- **15 Farklı Soru**: Fonemik, görsel ve işitsel becerileri ölçen kapsamlı testler
- **Sesli Komut**: Web Speech API ile soruların seslendirilmesi
- **Zaman Takibi**: Her soru için geri sayım ve performans ölçümü
- **Otomatik Skorlama**: DSM-5 kriterlerine dayalı risk analizi

### Disgrafi Tarama
- **Gerçek Yazı Analizi**: 6 farklı algoritma ile detaylı değerlendirme
  - Harf boyutu analizi
  - Satır eğikliği tespiti
  - Boşluk tutarlılığı
  - Yazı basıncı ölçümü
  - Tutarlılık analizi
  - Okunabilirlik değerlendirmesi
- **Dijital Canvas**: Touch/stylus desteği, renk ve kalınlık seçimi
- **Görsel Yükleme**: El yazısı fotoğrafı yükleme desteği

### Raporlama
- **PDF Export**: Profesyonel, renkli PDF raporlar
- **Detaylı Grafikler**: Radar chart ile görselleştirme
- **Risk Analizi**: Düşük/Orta/Yüksek risk seviyesi
- **Öneriler**: Risk seviyesine göre özelleştirilmiş öneriler

### UI/UX
- **İnteraktif Ana Sayfa**: Animasyonlu istatistikler ve özellikler
- **Dark Mode**: Göz dostu karanlık tema
- **Responsive**: Mobil, tablet ve masaüstü uyumlu
- **Smooth Animasyonlar**: Framer Motion ile akıcı geçişler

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

### Disleksi Testi (15 Soru)

#### Fonemik Farkındalık (5 soru)
- Ses tanıma ve eşleştirme
- Kafiye bulma
- Hece sayma
- Ses ayırma

#### Görsel Algı (5 soru)
- Harf tanıma ve ayırt etme
- Kelime doğruluğu
- Görsel tutarlılık
- Harf çifti eşleştirme

#### İşitsel İşleme (5 soru)
- Hece sayma
- Ses sayma
- Kelime uzunluğu karşılaştırma
- Son ses tanıma

**Özellikler:**
- Zaman bazlı performans ölçümü
- Sesli komut desteği (Web Speech API)
- Progress bar ve geri sayım
- Otomatik skorlama

### Disgrafi Testi

**6 Analiz Kriteri:**

1. **Harf Boyutu**: Piksel kapsama analizi
2. **Satır Eğikliği**: Varyans hesaplama ile hizalama kontrolü
3. **Boşluk Tutarlılığı**: Gap detection algoritması
4. **Yazı Basıncı**: Karanlık yoğunluk ölçümü
5. **Tutarlılık**: Segment bazlı karşılaştırma
6. **Okunabilirlik**: Sobel operatörü ile kenar tespiti

**Özellikler:**
- Touch/stylus desteği
- 4 farklı kalem kalınlığı (2, 3, 5, 8px)
- 4 renk seçeneği
- Canvas indirme
- Görsel yükleme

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
