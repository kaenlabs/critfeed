# Supabase Setup Guide

Bu rehber Supabase veritabanınızı yapılandırmanız için gerekli adımları içerir.

## 1. Supabase SQL Editor'ı Açın

1. https://supabase.com adresine gidin
2. Projenizi açın (`fqqkutiltezimaadella`)
3. Sol menüden **SQL Editor**'ı seçin

## 2. Schema'yı Yükleyin

1. **New Query** butonuna tıklayın
2. `supabase/schema.sql` dosyasının tüm içeriğini kopyalayın
3. SQL Editor'a yapıştırın
4. **Run** butonuna basın (veya Ctrl+Enter)

## 3. Tabloların Oluştuğunu Kontrol Edin

1. Sol menüden **Table Editor**'ı açın
2. Şu tabloları görmeli siniz:
   - ✅ streamers
   - ✅ clips
   - ✅ jobs
   - ✅ settings

## 4. İlk Veriyi Ekleyin (Opsiyonel)

Test için bir yayıncı ekleyebilirsiniz:

```sql
INSERT INTO streamers (username, profile_url, display_name, follower_count) 
VALUES 
  ('xqc', 'https://kick.com/xqc', 'xQc', 100000),
  ('trainwreckstv', 'https://kick.com/trainwreckstv', 'Trainwreckstv', 50000);
```

## 5. Environment Variables Kontrolü

`.env.local` dosyanızı kontrol edin:

```env
NEXT_PUBLIC_SUPABASE_URL=https://fqqkutiltezimaadella.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
```

✅ Tüm credentials doğru girilmiş olmalı.

## 6. Uygulamayı Test Edin

```bash
npm run dev
```

1. http://localhost:3000/streamers adresine gidin
2. "Yayıncı Ekle" butonuna tıklayın
3. Bir yayıncı ekleyin
4. Yayıncının kartının göründüğünü kontrol edin

## Sorun Giderme

### Hata: "relation does not exist"
- Schema SQL'i çalıştırmayı unuttunuz
- SQL Editor'da schema.sql'i tekrar run edin

### Hata: "Invalid API key"
- Environment variables hatalı
- Supabase Dashboard → Settings → API'den tekrar kopyalayın

### Hata: "Permission denied"
- Row Level Security (RLS) aktif olabilir
- Şu SQL'i çalıştırın:
  ```sql
  ALTER TABLE streamers DISABLE ROW LEVEL SECURITY;
  ALTER TABLE clips DISABLE ROW LEVEL SECURITY;
  ALTER TABLE jobs DISABLE ROW LEVEL SECURITY;
  ALTER TABLE settings DISABLE ROW LEVEL SECURITY;
  ```

## Veritabanı Yapısı

### Streamers Table
- Kick yayıncı bilgileri
- Username, profile URL, stats

### Clips Table
- Toplanan klip metadata
- View count, duration, thumbnail

### Jobs Table
- Video işleme job'ları
- Status tracking (pending/processing/completed/failed)

### Settings Table
- Uygulama konfigürasyonu
- Automation settings, watermark config

## İleri Seviye

### Real-time Subscriptions
Job progress'i real-time takip etmek için:

```typescript
supabase
  .from('jobs')
  .on('UPDATE', payload => {
    console.log('Job updated:', payload);
  })
  .subscribe();
```

### Storage Setup (İleride)
Klip thumbnail'ları için:
1. Storage → Create bucket: `thumbnails`
2. Make bucket public
3. Upload thumbnails

---

**Tamamlandı mı?** ✅

Streamers sayfasına gidip bir yayıncı eklemeyi deneyin!
