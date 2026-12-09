import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();

// Yalnızca CORS_ORIGIN adresindeki frontend API'yi tarayıcıdan çağırabilir.
// CORS_ORIGIN tanımlı değilse hiçbir siteye izin verilmez (false = CORS kapalı).
app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.use(express.json()); // body -> req.body

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2416501032",
  });
});

app.use("/events", eventRoutes);
app.use("/auth", authRoutes);

// eşleşme yoksa
app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

// bozuk JSON gibi beklenmeyen hatalar da aynı biçimde döner
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { message: "Invalid JSON body" } });
  }
  console.error(err.message);
    res.status(500).json({ error: { message: "Server error" } });
});

export default app;