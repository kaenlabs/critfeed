# CritFeed - Otonom Instagram Reels Üretim Sistemi

Modern, yapay zeka destekli tam otonom Kick klip toplama ve Instagram Reels üretim sistemi.

![Dashboard Preview](/public/docs/screenshots/dashboard.png)

## 🚀 Özellikler

- **Otonom Klip Toplama**: Kick platformundan otomatik klip toplama
- **Akıllı Analiz**: En çok izlenen klipleri otomatik seçme
- **Video İşleme**: FFmpeg ile otomatik 9:16 formatına dönüştürme
- **Watermark Sistemi**: Marka görünürlüğü için otomatik watermark ekleme
- **Instagram Entegrasyonu**: Reels formatına otomatik dönüştürme
- **Tam Otomasyon**: 24/7 çalışan zamanlayıcı sistemi

## 🎨 Modern UI

- ✨ Glassmorphism efektleri
- 🎨 Vibrant gradient backgrounds
- 🌙 Professional dark theme
- 📱 Fully responsive design
- ⚡ Smooth animations

## 🛠️ Teknoloji Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Custom CSS** - Modern design system
- **Google Fonts** - Inter & Outfit typography

### Backend (Planlanan)
- **Node.js** - Runtime environment
- **Supabase** - PostgreSQL database
- **FFmpeg** - Video processing
- **Bull Queue** - Job management
- **Axios** - HTTP client

## 📦 Kurulum

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Supabase account (ücretsiz tier yeterli)

### Adımlar

1. **Projeyi klonlayın:**
   ```bash
   git clone <repo-url>
   cd critfeed
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Environment variables ayarlayın:**
   
   `.env.local` dosyası oluşturun:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

4. **Development server'ı başlatın:**
   ```bash
   npm run dev
   ```

5. **Tarayıcıda açın:**
   ```
   http://localhost:3000
   ```

## 📁 Proje Yapısı

```
critfeed/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Ana layout (sidebar + navigation)
│   ├── layout.css         # Layout styles
│   ├── page.tsx           # Dashboard sayfası
│   ├── page.css           # Dashboard styles
│   └── globals.css        # Global design system
├── public/                # Static assets
│   └── docs/             # Documentation & screenshots
├── .env.local            # Environment variables (git ignored)
├── .env.example          # Environment template
└── package.json          # Dependencies
```

## 🎯 Kullanım

### Dashboard
Ana kontrol paneli - sistem durumu, istatistikler ve hızlı işlemler.

### Yayıncılar (Yakında)
Kick yayıncılarını ekleyin ve yönetin.

### Klipler (Yakında)
Toplanan klipleri görüntüleyin, filtreleyin ve seçin.

### Otomasyon (Yakında)
Otomatik klip toplama ve video işleme ayarları.

## 🔧 Geliştirme

### Scripts
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```

### Design System
Global CSS variables ile kolay özelleştirme:
- Color palette (mor/mavi gradients)
- Spacing system
- Typography scale
- Border radius tokens
- Animation timings

## 🗺️ Roadmap

### Phase 1: ✅ Frontend Foundation
- [x] Next.js kurulum
- [x] Modern UI/UX tasarımı
- [x] Dashboard sayfası
- [x] Design system

### Phase 2: 🚧 Backend & Database
- [ ] Supabase schema
- [ ] Yayıncı CRUD operations
- [ ] Klip storage

### Phase 3: 🔮 Kick Integration
- [ ] Kick API research
- [ ] Klip toplama servisi
- [ ] Metadata parsing

### Phase 4: 🎬 Video Processing
- [ ] FFmpeg entegrasyonu
- [ ] Format dönüştürme (9:16)
- [ ] Watermark sistemi
- [ ] Instagram export

### Phase 5: ⚡ Automation
- [ ] Job queue (Bull)
- [ ] Cron scheduler
- [ ] Otomatik seçim algoritması
- [ ] Instagram API

### Phase 6: 📊 Analytics
- [ ] Performans metrikleri
- [ ] Viral skor tahmini
- [ ] Dashboard analytics

## 🤝 Katkıda Bulunma

Bu proje aktif geliştirme aşamasındadır. Katkılarınızı bekliyoruz!

## 📝 Lisans

MIT

## 📧 İletişim

Proje ile ilgili sorularınız için issue açabilirsiniz.

---

**Status**: 🚧 Active Development  
**Version**: 0.1.0 (Alpha)  
**Last Updated**: 2026-01-20
