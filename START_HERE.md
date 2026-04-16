# 🚀 DysDiag Web - Buradan Başla!

Hoş geldin! Bu dosya projeyi hızlıca çalıştırman için hazırlandı.

## ⚡ 3 Adımda Başla

### 1️⃣ Terminali Aç
```bash
cd dysdiag-web
```

### 2️⃣ Geliştirme Sunucusunu Başlat
```bash
npm run dev
```

### 3️⃣ Tarayıcıda Aç
```
http://localhost:3000
```

## 🎮 İlk Testini Yap

1. Ana sayfada "Disleksi Testi" veya "Disgrafi Testi" seç
2. Testi tamamla
3. Sonuçları gör!

## 📖 Daha Fazla Bilgi

- **Hızlı Başlangıç**: `QUICKSTART.md`
- **Proje Özeti**: `PROJECT_SUMMARY.md`
- **Özellikler**: `FEATURES.md`
- **Deployment**: `DEPLOYMENT.md`

## 🎯 Fuar Demosu İçin

Fuar için demo yapacaksan:

1. Tablet veya büyük ekranda aç
2. Dark mode'u dene (sağ üst köşe)
3. Her iki testi de dene
4. Sonuçlar sayfasını göster

## 💡 İpuçları

- **Port değiştir**: `npm run dev -- -p 3001`
- **Build yap**: `npm run build`
- **Type check**: `npm run type-check`
- **Temizle**: `npm run clean`

## 🆘 Sorun mu Yaşıyorsun?

### Port zaten kullanımda
```bash
npm run dev -- -p 3001
```

### Bağımlılık hatası
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build hatası
```bash
npm run clean
npm install
npm run build
```

## 🎨 Özelleştirme

### Renkleri Değiştir
`app/globals.css` dosyasını düzenle

### Yeni Soru Ekle
`lib/ml/disleksi-model.ts` dosyasını düzenle

### Skorlama Algoritması
`lib/ml/disleksi-model.ts` içinde `calculateDisleksiScore` fonksiyonunu düzenle

## 🚀 Deployment

### Vercel (En Kolay)
```bash
npm i -g vercel
vercel
```

### GitHub + Vercel
1. GitHub'a push et
2. vercel.com'da import et
3. Deploy!

## 📱 Test Senaryoları

### Senaryo 1: Disleksi Testi
1. Ana sayfadan "Disleksi Testi"
2. "Teste Başla" butonuna tıkla
3. 5 soruyu cevapla
4. Sonuçları gör

### Senaryo 2: Disgrafi Testi
1. Ana sayfadan "Disgrafi Testi"
2. Canvas'a yazı yaz
3. "Analiz Et" butonuna tıkla
4. Sonuçları gör

### Senaryo 3: Dark Mode
1. Sağ üst köşedeki ay/güneş ikonuna tıkla
2. Tema değişimini gör

## 🎉 Başarılar!

Projen hazır! Sorularını GitHub Issues'da sorabilirsin.

---

**Not**: İlk çalıştırmada bağımlılıklar yüklü olduğu için hemen başlayabilirsin!
