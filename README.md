# Kampüs Etkinlik

Fakültedeki seminer, atölye, söyleşi ve yarışmaları listeleyen, etkinlik ekleme / güncelleme / silme yapılabilen web uygulaması. Web Teknolojileri ve Programlama dersi kapsamında geliştirilmiştir.

**Öğrenci no:** 2416501032

## Projeler

| Klasör | İçerik | Ayrıntı |
| --- | --- | --- |
| `frontend/` | React + TypeScript + Vite arayüzü | `frontend/README.md` |
| `backend/` | Node + Express REST API, MongoDB (Mongoose), JWT ile kimlik doğrulama | `backend/README.md` |

## Backend özeti

- Etkinlikler MongoDB'de saklanır. Okuma (GET) herkese açıktır.
- Kullanıcılar kayıt olur, giriş yapar ve JWT alır. Etkinlik oluşturma, güncelleme ve silme için token gerekir.
- Bir etkinliği yalnızca sahibi değiştirebilir veya silebilir.
- Tüm endpoint'ler, status code'lar ve hata biçimi için `backend/README.md` dosyasına bakın.

## Hızlı başlangıç

Backend (`backend/` klasöründe):

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# .env içine kendi MONGODB_URI ve JWT_SECRET değerlerini yaz
npm run seed
npm run dev
```

API `http://localhost:3000` adresinde açılır. Sağlık kontrolü: `http://localhost:3000/health`

Frontend (`frontend/` klasöründe):

```bash
npm install
npm run dev
```

> `.env` dosyası GitHub'a gönderilmez. Gerçek bağlantı adresi ve gizli anahtar yalnızca yerel `.env` dosyasında durur.