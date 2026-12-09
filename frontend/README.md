# Kampüs Etkinlikleri (React + TypeScript + Vite)

**Canlı site:** https://mehmetsucaglar-frontend.vercel.app/ (canlı sitede API adresi henüz tanımlı olmadığı için veriler gelmez; uygulamayı yerelde çalıştırmak için aşağıya bakın)

Fakültedeki seminer, atölye ve söyleşileri listeleyen, etkinlik ekleme / güncelleme / silme yapılabilen React uygulaması.
Veriler kendi backend API'mizden (`../backend`) gelir; kullanıcı kayıt olur, giriş yapar ve yalnızca kendi etkinliklerini ekler, düzenler, siler. Oturum (JWT) `localStorage`'da tutulur, sayfa yenilenince korunur.

## Sayfalar (10 rota)

| Adres | Sayfa |
| --- | --- |
| `/` | Ana sayfa (yaklaşan 2 etkinlik) |
| `/events` | Tüm etkinlikler, arama ve kategori filtresi |
| `/events/:id` | Etkinlik detayı |
| `/admin` | Yönetim (giriş gerekir): etkinlik tablosu; Düzenle ve Sil yalnızca etkinliğin sahibine görünür (silmeden önce onay) |
| `/admin/new` | Etkinlik ekle (giriş gerekir) |
| `/admin/:id/edit` | Etkinlik güncelle (giriş gerekir, yalnızca sahibi) |
| `/login` | Giriş formu (doğrulamalı, API'ye bağlı) |
| `/register` | Kayıt formu (doğrulamalı, API'ye bağlı; kayıttan sonra otomatik giriş) |
| `/forgot-password` | Şifremi unuttum formu (doğrulamalı; demo, e-posta gönderilmez) |
| `*` | Sayfa bulunamadı |

## Klasör yapısı (`src/`)

- `main.tsx` — giriş dosyası; `BrowserRouter`, `AuthProvider` ve `EventsProvider` ile uygulamayı sarar.
- `App.tsx` — Header, Navigation, Footer ve 10 rotanın tanımı.
- `api/` — `client.ts` (tek ortak Axios istemcisi, token interceptor'ı, hata mesajı yardımcısı), `event-service.ts`, `auth-service.ts`.
- `context/` — `AuthProvider` (giriş yapan kullanıcı, login/logout), `EventsProvider` (API'den gelen liste, loading/error, ekle/güncelle/sil), `useAuth` ve `useEvents` hook'ları.
- `pages/` — her rota için bir sayfa bileşeni.
- `components/layout/` — Header, Navigation (oturuma göre değişir, Çıkış düğmesi), Footer.
- `components/auth/` — ProtectedRoute (giriş isteyen sayfaları sarar).
- `components/events/` — EventCard, EventList, EventFilter, EventDetail.
- `components/forms/` — EventForm, FormField.
- `types/` — `campus-event.ts` (`_id`, `owner` dahil), `user.ts`.
- `utils/` — form doğrulama (`validators.ts`), tarih biçimi (`format.ts`), API ↔ tarih kutusu dönüştürücüleri (`format-date.ts`).
- `App.css` — tüm stiller.

## Form doğrulama kuralları

- **Etkinlik:** ad 3–100 karakter, kategori seçili, tarih ve saat dolu, yer boş değil, kontenjan 1–1000 arası tam sayı, açıklama 10–500 karakter.
- **Giriş:** geçerli e-posta, şifre en az 6 karakter.
- **Kayıt:** ad soyad en az 3 karakter, geçerli e-posta, şifre en az 6 karakter, şifre tekrarı aynı.
- **Şifremi unuttum:** geçerli e-posta.

## Kurulum ve çalıştırma

Önce backend çalışıyor olmalı (`../backend/README.md`): `npm run seed`, `npm run dev`. İki terminal gerekir; biri kapalıysa hiçbir şey çalışmaz.

1. Bağımlılıkları yüklemek için: `npm install`
2. `.env` dosyasını oluştur: `cp .env.example .env` (Windows: `copy .env.example .env`)
3. Geliştirme sunucusunu başlatmak için: `npm run dev` (`.env` değişince yeniden başlat)
4. Yayına hazırlamak için: `npm run build`

### Ortam değişkenleri

| Değişken | Açıklama | Örnek |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend'in adresi. Yalnızca buradan okunur, kodda sabit adres yoktur. | `http://localhost:3000` |

Backend tarafında `CORS_ORIGIN`, bu frontend'in adresi (`http://localhost:5173`) olmalıdır. `.env` dosyası GitHub'a gönderilmez, `.env.example` gönderilir.

`vercel.json` tüm adresleri `index.html`'e yönlendirir; böylece `/events` gibi adresler doğrudan açılınca da çalışır.
