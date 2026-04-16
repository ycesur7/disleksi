# Deployment Guide - DysDiag Web

## Vercel ile Deployment (Önerilen)

### 1. GitHub Repository Oluştur

```bash
cd dysdiag-web
git init
git add .
git commit -m "Initial commit: DysDiag Web Platform"
git branch -M main
git remote add origin https://github.com/[kullanici-adi]/dysdiag-web.git
git push -u origin main
```

### 2. Vercel'e Deploy Et

#### Yöntem A: Vercel Dashboard (Kolay)

1. [vercel.com](https://vercel.com) adresine git
2. "Import Project" butonuna tıkla
3. GitHub repository'ni seç
4. Framework: Next.js (otomatik algılanır)
5. "Deploy" butonuna tıkla

#### Yöntem B: Vercel CLI

```bash
# Vercel CLI'yi yükle
npm i -g vercel

# Login ol
vercel login

# Deploy et
vercel

# Production deploy
vercel --prod
```

### 3. Environment Variables (Opsiyonel)

Vercel Dashboard > Settings > Environment Variables:

```
NEXT_PUBLIC_GA_ID=your-google-analytics-id
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

### 4. Custom Domain (Opsiyonel)

Vercel Dashboard > Settings > Domains:
- Custom domain ekle
- DNS ayarlarını güncelle

## Diğer Platformlar

### Netlify

```bash
# netlify.toml dosyası oluştur
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "22"
```

### Docker

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

## Performance Optimizasyonları

### 1. Image Optimization

- Next.js Image component kullanıldı
- WebP formatı otomatik
- Lazy loading aktif

### 2. Code Splitting

- Dynamic imports kullan
- Route-based splitting aktif

### 3. Caching

```javascript
// next.config.js
module.exports = {
  headers: async () => [
    {
      source: '/:all*(svg|jpg|png)',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
}
```

## Analytics Entegrasyonu

### Google Analytics

```typescript
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

## Monitoring

### Vercel Analytics

```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Güvenlik

### Security Headers

`vercel.json` dosyasında zaten yapılandırıldı:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection

### HTTPS

- Vercel otomatik SSL sertifikası sağlar
- Custom domain için Let's Encrypt

## Backup

### Database (LocalStorage)

- Kullanıcı verileri tarayıcıda
- Export/Import özelliği eklenebilir

### Code

- GitHub repository
- Vercel otomatik backup

## Rollback

```bash
# Vercel CLI ile önceki versiyona dön
vercel rollback
```

## Monitoring & Logs

```bash
# Vercel logs
vercel logs

# Production logs
vercel logs --prod
```

## Checklist

- [ ] GitHub repository oluşturuldu
- [ ] Vercel'e deploy edildi
- [ ] Custom domain eklendi (opsiyonel)
- [ ] Analytics kuruldu (opsiyonel)
- [ ] SSL sertifikası aktif
- [ ] Performance test yapıldı
- [ ] Mobile responsive test yapıldı
- [ ] PWA özellikleri test edildi
- [ ] Dark mode test edildi
- [ ] Tüm testler çalışıyor

## Destek

Sorun yaşarsan:
1. Vercel logs kontrol et
2. Browser console kontrol et
3. GitHub Issues aç
