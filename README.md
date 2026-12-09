# Kampüs Etkinlik

Fakültedeki seminer, atölye, söyleşi ve yarışmaları listeleyen, kayıtlı kullanıcıların kendi etkinliklerini ekleyip düzenleyip silebildiği full-stack web uygulaması. Web Teknolojileri ve Programlama dersi kapsamında geliştirilmiştir.

**Öğrenci no:** 2416501032

## Özellikler

- Etkinlik listesi, detay, arama ve kategori süzme (süzmeyi backend yapar)
- Ana sayfada yaklaşan etkinlikler
- Kayıt ve giriş (JWT); oturum sayfa yenilenince korunur
- Giriş yapan kullanıcı etkinlik ekler, kendi etkinliğini düzenler ve siler
- Düzenle ve Sil düğmeleri yalnızca etkinliğin sahibine görünür; asıl kontrol backend'dedir (401, 403)
- Veri beklenirken "Yükleniyor", liste boşken "Henüz etkinlik yok", sunucuya ulaşılamazsa hata mesajı

## Projeler

| Klasör | İçerik | Ayrıntı |
| --- | --- | --- |
| `frontend/` | React + TypeScript + Vite arayüzü, Axios ile API'ye bağlı | `frontend/README.md` |
| `backend/` | Node + Express REST API, MongoDB (Mongoose), JWT, CORS | `backend/README.md` |

Tüm endpoint'ler, status code'lar ve hata biçimi için `backend/README.md` dosyasına bakın. `backend/requests/kampus-api.json` Postman collection'ıdır.

## Çalıştırma

Backend ve frontend ayrı programlardır; ikisi de açık olmalı (iki terminal).

**1. Backend** (`backend/` klasöründe):

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# .env içine kendi MONGODB_URI ve JWT_SECRET değerlerini yaz
npm run seed             # örnek kullanıcıyı ve 6 etkinliği yükler
npm run dev              # http://localhost:3000
```

**2. Frontend** (`frontend/` klasöründe):

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # http://localhost:5173
```

`.env` değiştikten sonra ilgili sunucuyu yeniden başlatın.

## Ortam değişkenleri

| Dosya | Değişken | Açıklama | Örnek |
| --- | --- | --- | --- |
| `backend/.env` | `MONGODB_URI` | MongoDB bağlantı adresi (zorunlu) | `mongodb://127.0.0.1:27017/kampus` |
| `backend/.env` | `JWT_SECRET` | Token'ları imzalayan gizli anahtar (zorunlu) | uzun ve rastgele bir değer |
| `backend/.env` | `JWT_EXPIRES_IN` | Token süresi (isteğe bağlı) | `1h` |
| `backend/.env` | `CORS_ORIGIN` | API'ye tarayıcıdan erişebilen tek adres: frontend'in adresi | `http://localhost:5173` |
| `frontend/.env` | `VITE_API_BASE_URL` | Backend'in adresi; kodda sabit adres yoktur | `http://localhost:3000` |

`.env` dosyaları GitHub'a gönderilmez; gerekli anahtarlar `.env.example` dosyalarındadır. Gerçek bağlantı adresi ve gizli anahtar yalnızca yerel `.env` dosyalarında durur.

## Not

`npm run seed` örnek etkinlikleri parolası bilinmeyen bir seed kullanıcısına bağlar. Uygulamayı denemek için arayüzden yeni bir hesap oluşturun; ekleyip düzenleyip sileceğiniz etkinlikler o hesabın olur.
