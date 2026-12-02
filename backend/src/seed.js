import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();

await Event.deleteMany({});
await User.deleteMany({});

const rastgeleParola = crypto.randomBytes(16).toString("hex");
const passwordHash = await bcrypt.hash(rastgeleParola, 10);

const seedUser = await User.create({
  name: "Seed Kullanıcı",
  email: "seed@kampus.local",
  passwordHash,
});

const created = await Event.insertMany(
  seedEvents.map((etkinlik) => ({ ...etkinlik, owner: seedUser._id }))
);
console.log(`${created.length} etkinlik eklendi`);

await mongoose.disconnect();