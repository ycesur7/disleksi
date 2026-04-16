# Değişiklik Günlüğü

## v2.0.0 - Kapsamlı Güncelleme (2026-04-16)

### 🎉 Yeni Özellikler

#### Disleksi Modülü
- ✅ 15 farklı test sorusu eklendi (5'ten 15'e çıkarıldı)
- ✅ Fonemik farkındalık soruları genişletildi (5 soru)
- ✅ Görsel algı soruları eklendi (5 soru)
- ✅ İşitsel işleme soruları eklendi (5 soru)
- ✅ Daha kapsamlı skorlama algoritması

#### Disgrafi Modülü
- ✅ Gerçek el yazısı analizi algoritması
  - Harf boyutu analizi (piksel kapsama)
  - Satır eğikliği analizi (varyans hesaplama)
  - Boşluk tutarlılığı (gap detection)
  - Yazı basıncı (karanlık yoğunluk)
  - Tutarlılık analizi (segment karşılaştırma)
  - Okunabilirlik (kenar tespiti - Sobel operatörü)
- ✅ Touch/stylus desteği eklendi
- ✅ Kalem kalınlığı seçimi (2, 3, 5, 8px)
- ✅ Renk seçimi (siyah, mavi, kırmızı, yeşil)
- ✅ Canvas indirme özelliği
- ✅ Gelişmiş çizim deneyimi

#### PDF Raporlama
- ✅ jsPDF entegrasyonu
- ✅ Profesyonel PDF rapor oluşturma
- ✅ Renkli grafik ve göstergeler
- ✅ Detaylı analiz tabloları
- ✅ Risk seviyesine göre öneriler
- ✅ Otomatik dosya indirme

#### Ana Sayfa
- ✅ Tamamen yeniden tasarlandı
- ✅ İnteraktif istatistik kartları
- ✅ Hover animasyonları
- ✅ Scroll-based animasyonlar
- ✅ Özellik grid'i (6 özellik)
- ✅ "Nasıl Çalışır" bölümü
- ✅ CTA (Call-to-Action) bölümü
- ✅ Gradient arka planlar
- ✅ Badge'ler ve ikonlar

### 🔧 İyileştirmeler

#### Performans
- Canvas rendering optimize edildi
- Image processing hızlandırıldı
- Animasyonlar smooth hale getirildi

#### UX/UI
- Daha fazla görsel geri bildirim
- Gelişmiş hata mesajları
- Loading state'leri iyileştirildi
- Responsive tasarım optimize edildi

#### Kod Kalitesi
- TypeScript type safety iyileştirildi
- Fonksiyonlar modüler hale getirildi
- Kod dokümantasyonu eklendi

### 📊 Teknik Detaylar

#### Yeni Bağımlılıklar
- jspdf: ^2.5.2
- html2canvas: ^1.4.1

#### Yeni Dosyalar
- `lib/pdf-generator.ts` - PDF oluşturma
- `CHANGELOG.md` - Bu dosya

#### Güncellenen Dosyalar
- `lib/ml/disleksi-model.ts` - 15 soru
- `lib/ml/disgrafi-model.ts` - Gerçek analiz
- `app/page.tsx` - Yeni ana sayfa
- `app/disgrafi/page.tsx` - Gelişmiş çizim
- `app/sonuclar/page.tsx` - PDF indirme

### 🎯 Metrikler

- Toplam soru sayısı: 5 → 15 (300% artış)
- Analiz algoritması: Rastgele → Gerçek
- PDF özelliği: Yok → Var
- Ana sayfa bileşenleri: 3 → 12+
- Animasyon sayısı: 5 → 20+

### 🐛 Düzeltilen Hatalar

- Canvas touch desteği eksikliği
- PDF oluşturma fonksiyonu placeholder
- Ana sayfa statik içerik
- Disgrafi analizi rastgele değerler
- TypeScript type hataları

### 📝 Notlar

- Tüm özellikler client-side çalışır
- Backend gerektirmez
- Vercel'e deploy edilebilir
- PWA desteği devam ediyor

### 🔜 Gelecek Planlar

- [ ] Daha fazla test sorusu (20+)
- [ ] Ses efektleri
- [ ] Başarı rozetleri
- [ ] İlerleme grafiği
- [ ] Çoklu kullanıcı profili
- [ ] Export/Import özelliği

---

## v1.0.0 - İlk Sürüm (2026-04-16)

### Temel Özellikler
- Next.js 15 + TypeScript
- Disleksi testi (5 soru)
- Disgrafi testi (basit)
- Sonuç görüntüleme
- Dark mode
- Responsive tasarım
