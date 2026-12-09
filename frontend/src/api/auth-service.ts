import type { User } from "../types/user";
import { api } from "./client";

export interface LoginResult {
  token: string;
  user: User;
}

export async function register(name: string, email: string, password: string): Promise<User> {
  const res = await api.post<User>("/auth/register", { name, email, password });
  return res.data;
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const res = await api.post<LoginResult>("/auth/login", { email, password });
  return res.data;
}

export async function getCurrentUser(): Promise<User> {
  const res = await api.get<User>("/auth/me");
  return res.data;
}
