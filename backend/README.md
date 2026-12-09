# Kampüs Etkinlik API (Backend)

Express ile yazılmış, etkinlikleri JSON olarak sunan REST API. Veriler **MongoDB**'de (Mongoose ile) saklanır. Kullanıcılar kayıt olur, giriş yapar ve **JWT** alır; etkinlik oluşturma, güncelleme ve silme token ister, bir etkinliği yalnızca sahibi değiştirebilir. Etkinlikleri okumak (GET) herkese açıktır.

## Çalıştırma

```bash
cd backend
npm install
cp .env.example .env     # Windows: copy .env.example .env
# .env içindeki MONGODB_URI ve JWT_SECRET değerlerini kendi değerlerinle değiştir
# CORS_ORIGIN, frontend'in adresi olmalı (varsayılan örnek: http://localhost:5173)
npm run seed             # örnek kullanıcıyı ve 6 etkinliği veritabanına yükler
npm run dev
```

Sunucu `http://localhost:3000` adresinde açılır. Sağlık kontrolü: <http://localhost:3000/health>

## Ortam değişkenleri

| Değişken | Açıklama | Örnek |
| --- | --- | --- |
| `PORT` | Sunucunun dinleyeceği port (isteğe bağlı) | `3000` |
| `MONGODB_URI` | MongoDB bağlantı adresi (zorunlu) | `mongodb://127.0.0.1:27017/kampus` |
| `JWT_SECRET` | Token'ları imzalayan gizli anahtar (zorunlu). Uzun ve rastgele olmalı. Yoksa sunucu başlamaz. | `degistir-bunu-uzun-rastgele-bir-deger` |
| `JWT_EXPIRES_IN` | Token'ın geçerlilik süresi (isteğe bağlı, varsayılan `1h`) | `1h` |
| `CORS_ORIGIN` | API'yi tarayıcıdan çağırmasına izin verilen tek adres: frontend'in adresi. Sonunda `/` olmaz, port doğru olmalı. Tanımlı değilse tarayıcı istekleri engellenir. | `http://localhost:5173` |

`.env` dosyası GitHub'a gönderilmez. Gerçek değerler (MongoDB adresi, kullanıcı adı, parola ve `JWT_SECRET`) yalnızca kendi `.env` dosyanda durur. Gerekli değişkenler için `.env.example` dosyasına bakın. Rastgele bir secret üretmek için:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | `node --watch` ile başlatır, dosya değişince yeniden başlar |
| `npm start` | Normal başlatır |
| `npm run seed` | Etkinlikleri ve kullanıcıları siler; bir seed kullanıcısı (parolası hash'li, rastgele) ve ona ait 6 örnek etkinlik ekler (2'si geçmiş tarihli). Kaç kez çalıştırılırsa çalıştırılsın sonuçta 6 etkinlik kalır. |

## Klasör yapısı

```
backend/
  src/
    app.js                           Express uygulaması, middleware, route bağlama
    server.js                        .env okur, JWT_SECRET'ı denetler, veritabanına bağlanır, portu dinler
    seed.js                          Seed kullanıcısını ve örnek etkinlikleri yükler
    config/database.js               MongoDB bağlantısı (MONGODB_URI'yi .env'den okur)
    middleware/auth.js               Bearer token'ı doğrular, req.user'ı doldurur
    models/event-model.js            Etkinlik schema'sı (owner dahil)
    models/user-model.js             Kullanıcı schema'sı (passwordHash yanıtlarda gizli)
    utils/date.js                    GG-AA-YYYY <-> Date dönüşümü, bugünün başı
    routes/auth-routes.js            /auth/register, /auth/login, /auth/me
    routes/event-routes.js           Hangi adres hangi fonksiyona gider
    controllers/auth-controller.js   Kayıt, giriş, ben kimim
    controllers/event-controller.js  Etkinlik işlemleri ve sahiplik kontrolü
    data/seed-events.js              Seed için örnek etkinlikler
  requests/
    kampus-api.json                  Postman collection
    run-results.json                 Collection Runner sonucu
  .env.example
  .gitignore
  package.json
```

## Veri modelleri

### Event

| Alan | Tür | Kural |
| --- | --- | --- |
| `title` | String | zorunlu, boşluklar kırpılır, 3–100 karakter |
| `category` | String | zorunlu, `Seminer`, `Atölye`, `Söyleşi` veya `Yarışma` |
| `date` | Date | zorunlu. API'de **`GG-AA-YYYY`** (örn. `15-10-2026`), veritabanında gerçek tarih |
| `time` | String | isteğe bağlı, varsayılan boş |
| `location` | String | isteğe bağlı, boşluklar kırpılır |
| `description` | String | isteğe bağlı, en çok 500 karakter |
| `capacity` | Number | en az 0, varsayılan 0 |
| `owner` | ObjectId | zorunlu, etkinliği oluşturan kullanıcının `_id`'si. **Token'dan gelir**, body'ye yazılan yok sayılır ve değiştirilemez |
| `createdAt`, `updatedAt` | Date | otomatik |

### User

| Alan | Tür | Kural |
| --- | --- | --- |
| `name` | String | zorunlu |
| `email` | String | zorunlu, benzersiz, küçük harfe çevrilir, boşluklar kırpılır |
| `passwordHash` | String | parolanın bcrypt hash'i. **Hiçbir yanıtta görünmez.** |
| `createdAt`, `updatedAt` | Date | otomatik |

## REST sözleşmesi

| Method | Endpoint | Amaç | Token | Başarılı | Hata |
| --- | --- | --- | --- | --- | --- |
| GET | `/health` | Sunucu ayakta mı | — | 200 | — |
| POST | `/auth/register` | Kayıt ol | — | 201 | 400, 409 |
| POST | `/auth/login` | Giriş yap, token al | — | 200 | 400, 401 |
| GET | `/auth/me` | Token sahibini getir | gerekli | 200 | 401 |
| GET | `/events` | Liste (`?search=` ve `?category=`) | — | 200 | — |
| GET | `/events/upcoming` | Bugün ve sonrası, tarihe göre sıralı | — | 200 | — |
| GET | `/events/:id` | Tek etkinlik | — | 200 | 404 |
| POST | `/events` | Yeni etkinlik | gerekli | 201 | 400, 401 |
| PATCH | `/events/:id` | Gönderilen alanları güncelle (yalnızca sahibi) | gerekli | 200 | 400, 401, 403, 404 |
| DELETE | `/events/:id` | Sil (yalnızca sahibi) | gerekli | 204 | 401, 403, 404 |

Token şu başlıkla gönderilir: `Authorization: Bearer <token>`.

### Status code'lar

- **200** tamam, **201** oluşturuldu, **204** içerik yok (silindi)
- **400** eksik/yanlış veri
- **401** kimlik doğrulanamadı: token yok, bozuk, başka secret'la imzalanmış ya da süresi dolmuş; giriş bilgileri yanlış
- **403** giriş yapılmış ama bu etkinlik kullanıcıya ait değil
- **404** bulunamadı (geçersiz ya da olmayan `_id` dahil)
- **409** bu e-posta zaten kayıtlı
- **500** beklenmeyen sunucu hatası

### CORS

Backend yalnızca `CORS_ORIGIN` adresinden gelen tarayıcı isteklerine izin verir (`cors` paketinin `origin` ayarı). Postman ve Newman tarayıcı olmadığı için bu kurala takılmaz. Tarayıcı konsolunda "blocked by CORS policy" görürsen `CORS_ORIGIN` adresini ve backend'i yeniden başlatıp başlatmadığını kontrol et.

### Hata biçimi

Bütün hatalar aynı biçimdedir:

```json
{ "error": { "message": "Event not found" } }
```

### Kimlik doğrulama örnekleri

**POST /auth/register** → `201`

```json
{ "name": "Ayşe", "email": "ayse@ornek.com", "password": "gizli123" }
```

Yanıt: `{ "_id": "...", "name": "Ayşe", "email": "ayse@ornek.com", ... }`. Parola en az 6 karakter olmalı; `name`, `email` ve `password` zorunlu (eksikse 400). Aynı e-posta ikinci kez kaydedilirse 409 döner. Parola veritabanına düz metin değil bcrypt hash'i olarak yazılır, yanıtlarda `passwordHash` yoktur.

**POST /auth/login** → `200`

```json
{ "email": "ayse@ornek.com", "password": "gizli123" }
```

Yanıt: `{ "token": "eyJhbGciOi...", "user": { "_id": "...", "name": "Ayşe", "email": "ayse@ornek.com" } }`. Yanlış parola ve kayıtsız e-posta **aynı** yanıtı verir: `401 { "error": { "message": "Invalid email or password" } }`. Böylece hangi e-postaların kayıtlı olduğu öğrenilemez.

**GET /auth/me** → `200`

`Authorization: Bearer <token>` ile token sahibi döner. Token yoksa, bozuksa, `Bearer` öneki yoksa, başka secret'la imzalanmışsa ya da süresi dolmuşsa `401`.

### Etkinlik örnekleri

**GET /events?search=atölye&category=Atölye** → `200`: `search` başlıkta büyük/küçük harf fark etmeden arar, `category` tam eşleşir.

**GET /events/upcoming** → `200`: bugün ve sonraki etkinlikler, en yakın tarih önce.

**GET /events/yok** veya olmayan bir `_id` → `404`: `{ "error": { "message": "Event not found" } }`

**POST /events** (Header: `Authorization: Bearer <token>`) → `201`

```json
{ "title": "Git Atölyesi", "category": "Atölye", "date": "20-12-2026", "capacity": 30 }
```

Yanıttaki `owner`, token sahibinin `_id`'sidir. Body'ye `owner` yazılsa bile yok sayılır. Token yoksa `401`, zorunlu alan eksikse ya da tarih `GG-AA-YYYY` biçiminde değilse `400`.

**PATCH /events/:id** (Header: `Authorization: Bearer <token>`)

| Durum | Sonuç |
| --- | --- |
| Sahibi, `{ "capacity": 55 }` | 200, yalnızca `capacity` değişir |
| Başka bir kullanıcı | 403 |
| Token yok | 401 |
| Olmayan ya da geçersiz `:id` | 404 |
| Boş body `{}` | 400 `Body is empty` |
| `{ "category": "Parti" }` | 400 |
| `{ "owner": "..." }` ya da `{ "_id": "..." }` | 400 `... cannot be changed` |

**DELETE /events/:id** (Header: `Authorization: Bearer <token>`)

Sahibi siler: `204` (gövde yok). Başka bir kullanıcı: `403`. Token yok: `401`. Olmayan `:id` ya da ikinci silme: `404`.