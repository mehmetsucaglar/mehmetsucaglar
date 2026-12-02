import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res
        .status(400)
        .json({ error: { message: "name, email and password are required" } });
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: { message: "Password must be at least 6 characters" },
      });
    }

    const mevcut = await User.findOne({ email: email.trim().toLowerCase() });
    if (mevcut) {
      return res
        .status(409)
        .json({ error: { message: "Email is already registered" } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ error: { message: "Email is already registered" } });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ error: { message: "email and password are required" } });
    }

    const gecersiz = () =>
      res.status(401).json({ error: { message: "Invalid email or password" } });

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return gecersiz();
    }

    const dogru = await bcrypt.compare(password, user.passwordHash);
    if (!dogru) {
      return gecersiz();
    }

    const token = jwt.sign({ sub: String(user._id) }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({ error: { message: "Unauthorized" } });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}