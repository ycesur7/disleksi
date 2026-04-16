'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Target, Presentation, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function SunumRehberi() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <Badge variant="secondary" className="text-sm">
          🔒 Gizli Sayfa - Sadece Proje Ekibi İçin
        </Badge>
        <h1 className="text-4xl font-bold">TÜBİTAK 4006 Sunum Rehberi</h1>
        <p className="text-xl text-muted-foreground">
          Projenizi jüriye nasıl anlatacağınıza dair kapsamlı rehber
        </p>
      </motion.div>

      {/* Hızlı Başlangıç */}
      <Card className="border-2 border-primary">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-primary" />
            <CardTitle>Projenin Özeti (30 saniyede anlatın)</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg font-semibold">
            "DysDiag, 5-8 yaş arası çocuklarda disleksi ve disgrafi riskini erken tespit eden, 
            yapay zeka destekli bir web platformudur."
          </p>
          <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg space-y-2">
            <p className="font-semibold">✨ Öne Çıkan Özellikler:</p>
            <ul className="space-y-1 text-sm">
              <li>• 15 farklı oyunlaştırılmış test sorusu</li>
              <li>• Gerçek görüntü işleme algoritmaları ile el yazısı analizi</li>
              <li>• Profesyonel PDF raporlar</li>
              <li>• Tamamen ücretsiz ve erişilebilir</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Sunum Akışı */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Presentation className="h-6 w-6 text-green-500" />
            <CardTitle>Sunum Akışı (5-7 dakika)</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            {
              step: '1',
              title: 'Giriş (30 saniye)',
              content: 'Kendinizi tanıtın ve projenin adını söyleyin. "Merhaba, ben [İsim]. DysDiag projesini geliştirdim."',
              tip: 'Gülümseyerek ve özgüvenle başlayın!',
            },
            {
              step: '2',
              title: 'Problem (1 dakika)',
              content: 'Türkiye\'de her 10 çocuktan 1\'inde öğrenme güçlüğü var. Erken teşhis çok önemli ama pahalı ve zaman alıcı.',
              tip: 'İstatistikler kullanın, jüriyi probleme ikna edin.',
            },
            {
              step: '3',
              title: 'Çözüm (1 dakika)',
              content: 'DysDiag, oyunlaştırılmış testler ve yapay zeka ile ücretsiz, hızlı ve erişilebilir bir tarama platformu sunuyor.',
              tip: 'Ana sayfayı gösterin, kartları işaret edin.',
            },
            {
              step: '4',
              title: 'Demo - Disleksi (1.5 dakika)',
              content: 'Canlı olarak disleksi testini gösterin. 2-3 soruyu çözün, zaman sayacını ve ses özelliğini vurgulayın.',
              tip: 'Önceden hazırlanın, hangi soruları göstereceğinizi bilin.',
            },
            {
              step: '5',
              title: 'Demo - Disgrafi (1.5 dakika)',
              content: 'Canvas\'a yazı yazın veya önceden hazırladığınız bir görsel yükleyin. Analiz sonuçlarını gösterin.',
              tip: '"Bugün hava çok güzel" yazın - bu cümle iyi sonuç verir.',
            },
            {
              step: '6',
              title: 'Teknik Detaylar (1 dakika)',
              content: 'Gerçek algoritmaları anlatın: Piksel analizi, kenar tespiti, varyans hesaplama. PDF raporları gösterin.',
              tip: 'Çok teknik olmayın, basit ve anlaşılır anlatın.',
            },
            {
              step: '7',
              title: 'Sonuç ve Etki (30 saniye)',
              content: 'Projenin toplumsal etkisini vurgulayın. Binlerce çocuğa ücretsiz erişim sağlayabilir.',
              tip: 'Gelecek planlarınızı kısaca bahsedin.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                {item.step}
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-muted-foreground">{item.content}</p>
                <div className="bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded-lg">
                  <p className="text-sm">
                    <Lightbulb className="inline h-4 w-4 mr-1" />
                    <strong>İpucu:</strong> {item.tip}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Teknik Açıklamalar */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Target className="h-6 w-6 text-purple-500" />
            <CardTitle>Teknik Detayları Nasıl Anlatmalı?</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">🎯 Disleksi Testi</h4>
              <p className="text-muted-foreground mb-2">
                <strong>Basit Anlatım:</strong> "15 farklı soru ile çocuğun ses tanıma, harf ayırt etme ve 
                hece sayma becerilerini ölçüyoruz. Her doğru cevap puan kazandırıyor ve süre de önemli."
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Teknik Detay (jüri sorarsa):</strong> "Fonemik farkındalık, görsel algı ve işitsel 
                işleme olmak üzere 3 kategori. DSM-5 kriterlerine göre skorlama yapıyoruz."
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">✍️ Disgrafi Testi - Gerçek Analiz</h4>
              <p className="text-muted-foreground mb-2">
                <strong>Basit Anlatım:</strong> "Çocuk tablet veya bilgisayarda yazı yazıyor. Programımız 
                yazıyı analiz ediyor ve 6 farklı kriter üzerinden değerlendiriyor."
              </p>
              <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-lg space-y-2 text-sm">
                <p className="font-semibold">6 Analiz Kriteri (Basit Açıklama):</p>
                <ul className="space-y-1">
                  <li><strong>1. Harf Boyutu:</strong> "Harfler çok büyük veya çok küçük mü?"</li>
                  <li><strong>2. Satır Eğikliği:</strong> "Yazı düz mü yoksa eğri mi?"</li>
                  <li><strong>3. Boşluk:</strong> "Kelimeler arası boşluklar düzenli mi?"</li>
                  <li><strong>4. Basınç:</strong> "Kalem ne kadar güçlü kullanılmış?"</li>
                  <li><strong>5. Tutarlılık:</strong> "Tüm yazı boyunca aynı stil mi?"</li>
                  <li><strong>6. Okunabilirlik:</strong> "Yazı ne kadar net?"</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                <strong>Teknik Detay (jüri sorarsa):</strong> "Piksel analizi, varyans hesaplama, 
                gap detection ve Sobel kenar tespiti algoritmaları kullanıyoruz. Her piksel analiz ediliyor."
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">📄 PDF Raporlar</h4>
              <p className="text-muted-foreground">
                <strong>Basit Anlatım:</strong> "Test bitince otomatik olarak profesyonel bir rapor oluşturuluyor. 
                Ebeveynler bunu doktora götürebilir."
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Olası Sorular */}
      <Card>
        <CardHeader>
          <CardTitle>Jüri Soruları ve Cevapları</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              q: 'Bu testler tanı koyar mı?',
              a: 'Hayır, sadece tarama amaçlıdır. Kesin tanı için mutlaka bir uzmana gidilmeli. Biz sadece erken uyarı sistemi sağlıyoruz.',
            },
            {
              q: 'Yapay zeka nasıl çalışıyor?',
              a: 'Görüntü işleme algoritmaları kullanıyoruz. Her piksel analiz ediliyor, matematiksel hesaplamalar yapılıyor. Örneğin Sobel operatörü ile kenar tespiti yapıyoruz.',
            },
            {
              q: 'Neden web platformu seçtiniz?',
              a: 'Herkes erişebilsin diye. Telefon, tablet, bilgisayar - her cihazdan kullanılabiliyor. Uygulama indirmeye gerek yok.',
            },
            {
              q: 'Veriler güvende mi?',
              a: 'Evet, tüm veriler kullanıcının kendi cihazında saklanıyor. Sunucuya hiçbir veri gönderilmiyor. Tamamen gizli.',
            },
            {
              q: 'Kaç kişi kullandı?',
              a: 'Henüz test aşamasında ama demo olarak ailemiz ve arkadaşlarımızla denedik. Çok olumlu geri dönüşler aldık.',
            },
            {
              q: 'Gelecek planlarınız nedir?',
              a: 'Daha fazla soru eklemek, mobil uygulama yapmak ve okullarda kullanılmasını sağlamak istiyoruz.',
            },
          ].map((item, index) => (
            <div key={index} className="border-l-4 border-primary pl-4">
              <p className="font-semibold mb-1">❓ {item.q}</p>
              <p className="text-muted-foreground">✅ {item.a}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Yapılması Gerekenler */}
      <Card className="border-2 border-green-500">
        <CardHeader>
          <div className="flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-green-500" />
            <CardTitle>Sunum Öncesi Kontrol Listesi</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              'Projeyi en az 5 kez baştan sona test edin',
              'Demo için hangi soruları göstereceğinizi belirleyin',
              'Disgrafi için önceden bir yazı örneği hazırlayın',
              'PDF rapor indirmeyi deneyin',
              'İnternet bağlantısını kontrol edin',
              'Yedek plan hazırlayın (ekran görüntüleri)',
              'Sunumu arkadaşlarınıza yapın ve geri bildirim alın',
              'Zamanlamayı ölçün (5-7 dakika)',
              'Rahat ve özgüvenli olun!',
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded border-2 border-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Yapılmaması Gerekenler */}
      <Card className="border-2 border-red-500">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertCircle className="h-6 w-6 text-red-500" />
            <CardTitle>Yapılmaması Gerekenler</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              '❌ Çok hızlı konuşmayın - jüri anlamayabilir',
              '❌ Çok teknik terimler kullanmayın - basit anlatın',
              '❌ Sırtınızı jüriye dönmeyin - onlarla göz teması kurun',
              '❌ "Bilmiyorum" demeyin - "Bu konuyu araştırıyoruz" deyin',
              '❌ Panik yapmayın - bir şey ters giderse sakin kalın',
              '❌ Sadece koda odaklanmayın - projenin etkisini anlatın',
              '❌ Çok uzun anlatmayın - 7 dakikayı geçmeyin',
            ].map((item, index) => (
              <p key={index} className="text-red-600 dark:text-red-400">{item}</p>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Motivasyon */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <CardContent className="pt-6 text-center space-y-4">
          <div className="text-5xl">🌟</div>
          <h3 className="text-2xl font-bold">Başarılar!</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Harika bir proje geliştirdiniz. Özgüvenle anlatın, jüri sizin heyecanınızı hissedecektir. 
            Unutmayın: Siz bu projeyi en iyi bilen kişisiniz!
          </p>
          <div className="flex gap-4 justify-center text-4xl">
            🎯 💪 🚀 ⭐ 🏆
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
