import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET tanımlı değil");
  process.exit(1);
}

if (!process.env.CORS_ORIGIN) {
  console.warn("Uyarı: CORS_ORIGIN tanımlı değil, tarayıcıdan gelen istekler engellenecek");
}

try {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`API: http://localhost:${PORT}`);
  });
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}