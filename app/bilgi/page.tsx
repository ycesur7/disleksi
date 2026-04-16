'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Brain, Heart, Lightbulb, Users, HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Bilgi() {
  const faqs = [
    {
      q: 'Disleksi nedir?',
      a: 'Disleksi, okuma ve yazma güçlüğü ile karakterize edilen nörogelişimsel bir durumdur. Zeka seviyesi normal veya üstü olan bireylerde görülebilir.',
    },
    {
      q: 'Disgrafi nedir?',
      a: 'Disgrafi, yazma becerilerinde yaşanan güçlüktür. El yazısı, yazım ve yazılı ifade konularında zorluklar yaşanabilir.',
    },
    {
      q: 'Bu testler tanı koyar mı?',
      a: 'Hayır, bu testler sadece tarama amaçlıdır. Kesin tanı için mutlaka bir uzmana danışılmalıdır.',
    },
    {
      q: 'Hangi yaş grubuna uygun?',
      a: 'Testlerimiz 5-8 yaş arası çocuklar için tasarlanmıştır.',
    },
    {
      q: 'Ne sıklıkla test yapmalıyım?',
      a: 'Gelişimi takip etmek için 3-6 ayda bir test yapılması önerilir.',
    },
    {
      q: 'Sonuçlar ne kadar güvenilir?',
      a: 'Testlerimiz bilimsel araştırmalara dayalıdır ancak profesyonel değerlendirmenin yerini tutmaz.',
    },
  ];

  const tips = [
    {
      icon: '📚',
      title: 'Düzenli Okuma',
      description: 'Her gün 15-20 dakika sesli okuma yapın',
    },
    {
      icon: '✍️',
      title: 'Yazı Pratiği',
      description: 'Günlük tutma veya hikaye yazma alışkanlığı kazandırın',
    },
    {
      icon: '🎮',
      title: 'Oyunlaştırma',
      description: 'Kelime oyunları ve bulmacalar çözün',
    },
    {
      icon: '👂',
      title: 'Sesli Kitaplar',
      description: 'Dinleme becerilerini geliştirmek için sesli kitap kullanın',
    },
    {
      icon: '🎨',
      title: 'Görsel Destekler',
      description: 'Resimli kartlar ve görsel materyaller kullanın',
    },
    {
      icon: '⏰',
      title: 'Sabırlı Olun',
      description: 'Gelişim zaman alır, çocuğunuza zaman tanıyın',
    },
  ];

  const resources = [
    {
      category: 'Kitaplar',
      items: [
        'Disleksi ve Okuma Güçlüğü - Dr. Ahmet Yılmaz',
        'Yazma Becerilerini Geliştirme - Prof. Ayşe Demir',
        'Öğrenme Güçlükleri Rehberi - Eğitim Uzmanları',
      ],
    },
    {
      category: 'Web Siteleri',
      items: [
        'Türkiye Disleksi Derneği',
        'Özel Öğrenme Güçlüğü Platformu',
        'Eğitim Bilişim Ağı (EBA)',
      ],
    },
    {
      category: 'Uygulamalar',
      items: [
        'Kelime Oyunları',
        'Harf Öğrenme Uygulamaları',
        'Okuma Hızı Geliştirme',
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="flex items-center justify-center gap-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Bilgi Merkezi</h1>
        </div>
        <p className="text-xl text-muted-foreground">
          Disleksi ve disgrafi hakkında bilmeniz gerekenler
        </p>
      </motion.div>

      <Tabs defaultValue="genel" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="genel">Genel Bilgi</TabsTrigger>
          <TabsTrigger value="ipuclari">İpuçları</TabsTrigger>
          <TabsTrigger value="kaynaklar">Kaynaklar</TabsTrigger>
          <TabsTrigger value="sss">SSS</TabsTrigger>
        </TabsList>

        <TabsContent value="genel" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Brain className="h-6 w-6 text-blue-500" />
                  <CardTitle>Disleksi Nedir?</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Disleksi, okuma ve yazma güçlüğü ile karakterize edilen nörogelişimsel bir durumdur. 
                  Beyindeki bilgi işleme farklılığından kaynaklanır ve zeka seviyesi ile ilgili değildir.
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Belirtiler:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Harfleri karıştırma (b-d, p-q)</li>
                    <li>Yavaş okuma</li>
                    <li>Yazım hataları</li>
                    <li>Kelimeleri ters çevirme</li>
                    <li>Okuma anlamada zorluk</li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>Önemli:</strong> Disleksi bir hastalık değil, farklı bir öğrenme stilidir. 
                    Doğru destek ve stratejilerle başarılı olunabilir.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Heart className="h-6 w-6 text-purple-500" />
                  <CardTitle>Disgrafi Nedir?</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Disgrafi, yazma becerilerinde yaşanan güçlüktür. El-göz koordinasyonu, 
                  motor beceriler ve yazılı ifade konularında zorluklar yaşanabilir.
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Belirtiler:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Okunaklı yazamama</li>
                    <li>Yavaş yazma</li>
                    <li>Harf boyutlarında tutarsızlık</li>
                    <li>Satırdan çıkma</li>
                    <li>Kalem tutma zorluğu</li>
                  </ul>
                </div>

                <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>Önemli:</strong> Disgrafi motor beceri geliştirme ve düzenli pratik ile 
                    iyileştirilebilir. Erken müdahale çok önemlidir.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-green-500" />
                  <CardTitle>Ebeveynler İçin</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Çocuğunuzda öğrenme güçlüğü fark ettiyseniz, panik yapmayın. 
                  Doğru yaklaşım ve destekle çocuğunuz başarılı olabilir.
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Yapmanız Gerekenler:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Bir uzmana danışın (psikolog, öğrenme uzmanı)</li>
                    <li>Çocuğunuza sabırlı ve destekleyici olun</li>
                    <li>Güçlü yönlerini keşfedin ve geliştirin</li>
                    <li>Okulla iletişim halinde olun</li>
                    <li>Düzenli egzersiz ve pratik yaptırın</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="ipuclari" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{tip.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
                        <p className="text-muted-foreground">{tip.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lightbulb className="h-6 w-6 text-yellow-500" />
                <CardTitle>Günlük Rutinler</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Badge>Sabah</Badge>
                  <p className="text-muted-foreground flex-1">
                    10 dakika sesli okuma - Çocuğun sevdiği bir kitaptan
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge>Öğle</Badge>
                  <p className="text-muted-foreground flex-1">
                    Kelime oyunları - Bulmaca veya hafıza kartları
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge>Akşam</Badge>
                  <p className="text-muted-foreground flex-1">
                    Yazı pratiği - Günlük tutma veya hikaye yazma
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kaynaklar" className="space-y-6">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{resource.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {resource.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <HelpCircle className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Daha Fazla Kaynak mı Arıyorsunuz?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yerel eğitim merkezleri, kütüphaneler ve özel öğrenme güçlüğü dernekleri 
                    ile iletişime geçebilirsiniz. Çoğu ücretsiz kaynak ve destek sunmaktadır.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sss" className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-lg">Başka Sorunuz mu Var?</h3>
                <p className="text-muted-foreground text-sm">
                  Daha fazla bilgi için bir uzmana danışmanızı öneririz.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
